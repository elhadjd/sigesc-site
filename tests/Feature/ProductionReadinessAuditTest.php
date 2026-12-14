<?php

namespace Tests\Feature;

use App\Jobs\ForwardLeadToSigescCrmJob;
use App\Mail\ContactFormMail;
use App\Models\costumerContact;
use App\Models\newsletter;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

class ProductionReadinessAuditTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
    }

    public function test_all_eight_products_and_nineteen_modules_render_with_canonical_hreflang_and_existing_images(): void
    {
        $crawlerHeaders = ['User-Agent' => 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'];

        foreach (config('sigesc_products.products', []) as $slug => $prod) {
            $res = $this->withHeaders($crawlerHeaders)->get('/produtos/'.$slug);
            $res->assertOk();
            $html = $res->getContent();

            $this->assertStringContainsString("https://sisgesc.net/produtos/{$slug}", $html);
            $this->assertStringContainsString('hreflang="pt-AO"', $html);
            $this->assertStringContainsString('hreflang="x-default"', $html);
            $this->assertStringNotContainsString('ZYVO', $html);
            $this->assertStringNotContainsString('bosgc.sisgesc.net', $html);

            $mediaClass = $prod['media_class'] ?? null;
            if ($mediaClass && class_exists($mediaClass)) {
                foreach ($mediaClass::all() as $shot) {
                    $this->assertFileExists(public_path(ltrim($shot['src'], '/')), "Missing screenshot {$shot['src']}");
                }
            }
        }

        // Aliases redirect via 301 to single canonical product URL (no duplicate 200 alternate pages in GSC)
        $this->withHeaders($crawlerHeaders)
            ->get('/produtos/clinica')
            ->assertRedirect('/produtos/hospitalar')
            ->assertStatus(301);

        $this->withHeaders($crawlerHeaders)
            ->get('/produtos/hotel')
            ->assertRedirect('/produtos/hotelaria')
            ->assertStatus(301);

        $modules = config('sigesc_modules', []);
        $this->assertCount(21, $modules);

        foreach ($modules as $mod) {
            $slug = $mod['slug'];
            if (! empty($mod['image'])) {
                $this->assertFileExists(public_path(ltrim($mod['image'], '/')), "Missing module hero {$mod['image']}");
            }
            foreach (($mod['screenshots'] ?? []) as $shot) {
                $this->assertFileExists(public_path(ltrim($shot['src'], '/')), "Missing module screenshot {$shot['src']}");
            }

            $res = $this->withHeaders($crawlerHeaders)->get('/modules/'.$slug);
            $res->assertOk();
            $html = $res->getContent();
            $this->assertStringContainsString("https://sisgesc.net/modules/{$slug}", $html);
            $this->assertStringContainsString('BreadcrumbList', $html);
            $this->assertStringContainsString('ImageObject', $html);
        }

        // Top-level standalone module shortcuts 301 redirect to canonical /modules/{slug}
        foreach ([
            '/faturacao-eletronica-agt' => '/modules/faturacao-eletronica-agt',
            '/inteligencia-artificial' => '/modules/inteligencia-artificial',
            '/whatsapp-omnicanal' => '/modules/whatsapp-e-omnicanal',
            '/sigesc-ai-marketing' => '/modules/marketing',
            '/telefonia' => '/modules/chamadas-e-conferencias',
            '/contratos' => '/modules/contratos',
            '/relatorios' => '/modules/relatorios',
            '/pos-restauracao' => '/modules/restaurantes',
            '/faturas-parceladas' => '/modules/faturas-parceladas-e-subscricoes',
        ] as $standalone => $canonicalTarget) {
            $this->get($standalone)->assertRedirect($canonicalTarget)->assertStatus(301);
        }
    }

    public function test_unknown_routes_and_unwhitelisted_params_return_404_not_soft_200_or_500(): void
    {
        $this->get('/modules/modulo-inexistente-xyz-999')->assertNotFound();
        $this->get('/resources/recurso-inexistente-xyz')->assertNotFound();
        $this->get('/clients/pagina-inexistente-xyz')->assertNotFound();
        $this->get('/shop/subpagina-inexistente-xyz')->assertNotFound();
        $this->get('/pagina-totalmente-inexistente-404')
            ->assertNotFound()
            ->assertInertia(fn ($page) => $page
                ->component('errors/NotFound')
                ->where('seo.robots', 'noindex,nofollow')
            );

        $this->get('/privacy')->assertRedirect('/resources/privacy');
        $this->get('/terms')->assertRedirect('/resources/terms');
    }

    public function test_sitemap_and_robots_txt_are_canonical_and_rfc9309_compliant(): void
    {
        $xml = $this->get('/sitemap.xml')->assertOk()->getContent();
        $this->assertStringContainsString('https://sisgesc.net/produtos/comercial', $xml);
        $this->assertStringContainsString('https://sisgesc.net/produtos/pagamento-inteligente', $xml);
        $this->assertStringContainsString('https://sisgesc.net/modules/faturacao-eletronica-agt', $xml);
        $this->assertStringContainsString('https://sisgesc.net/modules/contratos', $xml);
        $this->assertStringContainsString('https://sisgesc.net/modules/relatorios', $xml);
        $this->assertStringContainsString('<image:loc>https://sisgesc.net/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png</image:loc>', $xml);
        $this->assertStringContainsString('<image:loc>https://sisgesc.net/img/comercial/whatsapp-relatorios-desempenho-metricas-atendimento-sigesc.png</image:loc>', $xml);
        $this->assertStringContainsString('<image:loc>https://sisgesc.net/img/comercial/facebook-shopping-catalogo-produtos-meta-commerce-sigesc.png</image:loc>', $xml);
        // Non-canonical standalone alias must not duplicate /modules/... in sitemap
        $this->assertStringNotContainsString('<loc>https://sisgesc.net/whatsapp-omnicanal</loc>', $xml);
        $this->assertStringNotContainsString('<loc>https://sisgesc.net/pos-restauracao</loc>', $xml);
        $this->assertStringNotContainsString('<loc>https://sisgesc.net/contratos</loc>', $xml);

        $robots = file_get_contents(public_path('robots.txt'));
        $this->assertIsString($robots);
        $firstGroup = explode('# AI / generative', $robots)[0];
        $this->assertStringContainsString('User-agent: *', $firstGroup);
        $this->assertStringContainsString('Disallow: /admin/', $firstGroup);
        $this->assertStringContainsString('Disallow: /auth/', $firstGroup);
        $this->assertStringContainsString('Disallow: /new-chat', $firstGroup);
    }

    public function test_contact_lead_persists_with_utm_attribution_and_reply_to_without_spoofing_from(): void
    {
        Mail::fake();
        Queue::fake();

        $response = $this->from('/contact?intent=demo&product=hospitalar')->post('/contact/sendMessage', [
            'name' => 'Mateus',
            'surname' => 'Domingos',
            'email' => 'mateus@clinicaangola.co.ao',
            'phone' => '+244 923 111 222',
            'company_name' => 'Clínica Vida Luanda, Lda',
            'nif' => '5417009988',
            'lead_type' => 'demo',
            'product_slug' => 'hospitalar',
            'message' => 'Gostaríamos de agendar uma demonstração do SIGESC Hospitalar para 15 médicos.',
            'newsletter' => true,
            'utm_source' => 'google',
            'utm_medium' => 'cpc',
            'utm_campaign' => 'saude_angola_2026',
        ]);

        $response->assertRedirect();
        $response->assertSessionHasNoErrors();

        $lead = costumerContact::where('email', 'mateus@clinicaangola.co.ao')->first();
        $this->assertNotNull($lead);
        $this->assertSame('Clínica Vida Luanda, Lda', $lead->company_name);
        $this->assertSame('5417009988', $lead->nif);
        $this->assertSame('demo', $lead->lead_type);
        $this->assertSame('hospitalar', $lead->product_slug);
        $this->assertSame('google', $lead->utm_source);
        $this->assertSame('saude_angola_2026', $lead->utm_campaign);
        $this->assertSame('skipped', $lead->crm_sync_status);

        $this->assertDatabaseHas('newsletters', [
            'email' => 'mateus@clinicaangola.co.ao',
        ]);

        Mail::assertSent(ContactFormMail::class, function (ContactFormMail $mail) {
            return $mail->hasReplyTo('mateus@clinicaangola.co.ao');
        });

        Queue::assertNotPushed(ForwardLeadToSigescCrmJob::class);
    }

    public function test_crm_lead_forwarder_signs_hmac_payload_when_webhook_configured(): void
    {
        Http::fake([
            'https://crm.example.sisgesc.net/webhooks/leads' => Http::response(['ok' => true], 201),
        ]);

        config([
            'sigesc.crm.webhook_url' => 'https://crm.example.sisgesc.net/webhooks/leads',
            'sigesc.crm.api_token' => 'test_crm_bearer',
            'sigesc.crm.webhook_secret' => 'test_hmac_secret',
            'sigesc.crm.payload_driver' => 'webhook',
        ]);

        $lead = costumerContact::create([
            'uuid' => '11111111-2222-3333-4444-555555555555',
            'name' => 'Ana',
            'surname' => 'Paulo',
            'email' => 'ana@empresa.co.ao',
            'phone' => '+244929000111',
            'company_name' => 'Empresa Teste, Lda',
            'lead_type' => 'partner',
            'product_slug' => 'comercial',
            'message' => 'Candidatura ao Programa Parceiro Oficial 40.000 Kz.',
            'utm_source' => 'meta',
        ]);

        (new ForwardLeadToSigescCrmJob($lead->id))->handle();

        $lead->refresh();
        $this->assertSame('synced', $lead->crm_sync_status);
        $this->assertSame(201, $lead->crm_last_http_code);
        $this->assertNotNull($lead->crm_synced_at);

        Http::assertSent(function ($request) {
            return $request->url() === 'https://crm.example.sisgesc.net/webhooks/leads'
                && $request->hasHeader('Idempotency-Key', '11111111-2222-3333-4444-555555555555')
                && $request->hasHeader('Authorization', 'Bearer test_crm_bearer')
                && str_starts_with((string) $request->header('X-Sigesc-Signature')[0], 'sha256=');
        });
    }

    public function test_newsletter_endpoint_persists_subscriber_and_returns_json(): void
    {
        Mail::fake();

        $this->postJson('/newsletter/new-email', [
            'email' => 'gestor@kwanza.co.ao',
        ])->assertOk()->assertJson(['status' => 'ok']);

        $this->assertTrue(newsletter::where('email', 'gestor@kwanza.co.ao')->exists());
    }
}
