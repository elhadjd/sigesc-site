<?php

namespace App\Http\Controllers\public;

use App\Http\Controllers\Controller;
use App\Http\Controllers\NewsletterController;
use App\Jobs\ForwardLeadToSigescCrmJob;
use App\Mail\autoPassword;
use App\Mail\ContactFormMail;
use App\Mail\EmailVerify;
use App\Models\costumerContact;
use App\Models\User;
use App\Services\Seo\SeoBuilder;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

class contactController extends Controller
{
    public function __construct(
        protected SeoBuilder $seo
    ) {}

    public function index(Request $request)
    {
        $seo = $this->seo->forContact();
        $prerender = [
            'kicker' => 'Contacto & Demonstração',
            'headline' => 'Fale com a equipa comercial e técnica do SIGESC em Angola',
            'lead' => 'Agende uma demonstração personalizada dos 8 produtos do ecossistema SIGESC, peça uma proposta corporativa ou candidate-se ao Programa de Parceria.',
            'sections' => [
                [
                    'heading' => 'Canais diretos em Luanda, Angola',
                    'items' => [
                        'Telefone & WhatsApp: '.config('sigesc.whatsapp.display', '+244 929 147 445'),
                        'E-mail comercial: '.config('sigesc.crm.notify_email', 'comercial.sigesc@gmail.com'),
                        'Certificação oficial AGT: '.config('sigesc.agt_certification.number', 'FE/323/AGT/2026'),
                    ],
                ],
            ],
            'links' => [
                ['href' => url('/produtos'), 'label' => 'Ver os 8 produtos SIGESC'],
                ['href' => url('/prices'), 'label' => 'Ver planos em Kwanzas'],
                ['href' => url('/parceria'), 'label' => 'Programa de Parceria'],
            ],
        ];

        return $this->renderPublicPage($request, 'contact/index', [
            'seo' => $seo,
            'prerender' => $prerender,
            'prefill' => [
                'intent' => (string) $request->query('intent', ''),
                'product' => (string) $request->query('product', ''),
                'plan' => (string) $request->query('plan', ''),
                'cycle' => (string) $request->query('cycle', ''),
            ],
        ]);
    }

    public function senMessage(Request $request, costumerContact $costumerContact)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:120',
            'surname' => 'nullable|string|max:120',
            'email' => 'required|email|max:190',
            'phone' => 'required|string|max:40',
            'company_name' => 'nullable|string|max:190',
            'nif' => 'nullable|string|max:40',
            'lead_type' => 'nullable|string|max:40',
            'product_slug' => 'nullable|string|max:64',
            'plan_slug' => 'nullable|string|max:64',
            'billing_cycle' => 'nullable|string|max:24',
            'message' => 'required|string|min:10|max:5000',
            'newsletter' => 'nullable|boolean',
            'account' => 'nullable|boolean',
            'source_url' => 'nullable|string|max:500',
            'utm_source' => 'nullable|string|max:120',
            'utm_medium' => 'nullable|string|max:120',
            'utm_campaign' => 'nullable|string|max:160',
            'utm_term' => 'nullable|string|max:160',
            'utm_content' => 'nullable|string|max:160',
            'gclid' => 'nullable|string|max:190',
            'fbclid' => 'nullable|string|max:190',
        ]);

        // 1. Always persist lead to local database FIRST (never wrapped in an SMTP transaction!)
        $candidateAttributes = [
            'uuid' => (string) Str::uuid(),
            'name' => trim($validated['name']),
            'surname' => filled($validated['surname'] ?? null) ? trim((string) $validated['surname']) : '-',
            'email' => strtolower(trim($validated['email'])),
            'phone' => trim($validated['phone']),
            'company_name' => $validated['company_name'] ?? null,
            'nif' => $validated['nif'] ?? null,
            'lead_type' => $validated['lead_type'] ?? 'contact',
            'product_slug' => $validated['product_slug'] ?? null,
            'plan_slug' => $validated['plan_slug'] ?? null,
            'billing_cycle' => $validated['billing_cycle'] ?? null,
            'message' => trim($validated['message']),
            'user_id' => $request->user()?->id,
            'source_url' => $validated['source_url'] ?? $request->headers->get('referer'),
            'utm_source' => $validated['utm_source'] ?? null,
            'utm_medium' => $validated['utm_medium'] ?? null,
            'utm_campaign' => $validated['utm_campaign'] ?? null,
            'utm_term' => $validated['utm_term'] ?? null,
            'utm_content' => $validated['utm_content'] ?? null,
            'gclid' => $validated['gclid'] ?? null,
            'fbclid' => $validated['fbclid'] ?? null,
            'crm_sync_status' => filled(config('sigesc.crm.webhook_url')) ? 'pending' : 'skipped',
        ];

        $existingColumns = Schema::hasTable('costumer_contacts')
            ? Schema::getColumnListing('costumer_contacts')
            : ['name', 'surname', 'email', 'phone', 'message', 'user_id'];

        $safeAttributes = array_intersect_key($candidateAttributes, array_flip($existingColumns));
        $lead = $costumerContact->create($safeAttributes);

        // 2. Optional newsletter opt-in (fail-soft on mail errors)
        if (! empty($validated['newsletter'])) {
            try {
                app(NewsletterController::class)->create(
                    $candidateAttributes['email'],
                    $candidateAttributes['name'],
                    $candidateAttributes['surname']
                );
            } catch (\Throwable $e) {
                Log::warning('Newsletter opt-in from contact form failed', ['error' => $e->getMessage()]);
            }
        }

        // 3. Optional account creation (fail-soft)
        if (! empty($validated['account'])) {
            try {
                $this->newUser($request);
            } catch (\Throwable $e) {
                Log::warning('Optional user creation from contact form failed', ['error' => $e->getMessage()]);
            }
        }

        // 4. Send commercial team notification email (fail-soft so lead is never lost)
        try {
            $notifyEmail = (string) config('sigesc.crm.notify_email', 'comercial.sigesc@gmail.com');
            if ($notifyEmail !== '') {
                $mailPayload = array_merge($candidateAttributes, [
                    'messages' => $candidateAttributes['message'],
                ]);
                Mail::to($notifyEmail)->send(new ContactFormMail($mailPayload));
            }
        } catch (\Throwable $e) {
            Log::warning('Contact notification email failed after saving lead', [
                'lead_id' => $lead->id,
                'error' => $e->getMessage(),
            ]);
        }

        // 5. Optional queued forwarding to SIGESC CRM when SIGESC_CRM_LEAD_WEBHOOK_URL is configured
        if (filled(config('sigesc.crm.webhook_url'))) {
            try {
                ForwardLeadToSigescCrmJob::dispatch($lead->id);
            } catch (\Throwable $e) {
                Log::warning('Failed to dispatch ForwardLeadToSigescCrmJob', [
                    'lead_id' => $lead->id,
                    'error' => $e->getMessage(),
                ]);
            }
        }

        return redirect()
            ->back()
            ->with('success', 'Recebemos o seu pedido com sucesso! A nossa equipa comercial em Luanda entrará em contacto brevemente.')
            ->with('message', 'Pedido enviado com sucesso!');
    }

    public function newUser(Request $data): void
    {
        if (! User::where('email', $data->email)->first()) {
            DB::transaction(function () use ($data) {
                $password = Str::random(12);
                $user = User::create([
                    'socialType' => 'sisgesc.net',
                    'name' => $data->name,
                    'accountType' => 'client',
                    'email' => $data->email,
                    'password' => Hash::make($password),
                ]);

                $user->userProfile()->create([
                    'surname' => $data->surname ?: '-',
                    'country' => 'Angola',
                ]);

                Mail::to($user->email)->send(new autoPassword([
                    'name' => $user->name,
                    'email' => $user->email,
                    'password' => $password,
                ]));

                event(new Registered($user));

                Mail::to($user->email)->send(new EmailVerify([
                    'userName' => $user->name,
                    'id' => $user->id,
                ]));

                Auth::login($user->fresh());
            });
        }
    }
}
