<?php

namespace App\Http\Controllers\public;

use App\Http\Controllers\Controller;
use App\Jobs\ForwardLeadToSigescCrmJob;
use App\Models\costumerContact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

class CompanyController extends Controller
{
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:190',
            'phone' => 'required|string|max:40',
            'country' => 'nullable|string|max:100',
            'activity' => 'nullable|string|max:150',
            'city' => 'nullable|string|max:120',
            'nif' => 'nullable|string|max:40',
        ]);

        $candidate = [
            'uuid' => (string) Str::uuid(),
            'name' => trim($validated['name']),
            'surname' => '-',
            'email' => strtolower(trim($validated['email'])),
            'phone' => trim($validated['phone']),
            'company_name' => trim($validated['name']),
            'nif' => $validated['nif'] ?? null,
            'lead_type' => 'pricing',
            'product_slug' => 'comercial',
            'message' => sprintf(
                'Pedido de abertura de empresa: %s | NIF: %s | Cidade: %s | Atividade: %s',
                $validated['name'],
                $validated['nif'] ?? '-',
                $validated['city'] ?? 'Luanda',
                $validated['activity'] ?? '-'
            ),
            'crm_sync_status' => filled(config('sigesc.crm.webhook_url')) ? 'pending' : 'skipped',
        ];

        $columns = Schema::hasTable('costumer_contacts')
            ? Schema::getColumnListing('costumer_contacts')
            : ['name', 'surname', 'email', 'phone', 'message'];

        $lead = costumerContact::create(array_intersect_key($candidate, array_flip($columns)));

        if (filled(config('sigesc.crm.webhook_url'))) {
            try {
                ForwardLeadToSigescCrmJob::dispatch($lead->id);
            } catch (\Throwable $e) {
                Log::warning('Failed to queue company lead to CRM', ['error' => $e->getMessage()]);
            }
        }

        $target = (string) config('sigesc.getting_started_url', 'https://admin.sisgesc.net/getting-started');

        if ($request->wantsJson() && ! $request->header('X-Inertia')) {
            return response()->json([
                'status' => 'ok',
                'redirect_url' => $target,
            ]);
        }

        return redirect()->away($target);
    }
}
