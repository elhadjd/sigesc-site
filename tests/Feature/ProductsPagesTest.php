<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductsPagesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
    }

    public function test_hospitalar_media_resolves_images(): void
    {
        $shots = \App\Support\HospitalarMedia::all();

        $this->assertNotEmpty($shots);
        $this->assertSame('/img/produtos/hospitalar/dashboard.png', \App\Support\HospitalarMedia::heroSrc());
        $this->assertContains('recepcao', collect($shots)->pluck('key')->all());
        $this->assertContains('faturacao', collect($shots)->pluck('key')->all());
    }

    public function test_hub_media_resolves_images(): void
    {
        $shots = \App\Support\HubMedia::all();

        $this->assertNotEmpty($shots);
        $this->assertSame('/img/produtos/hub/dashboard.png', \App\Support\HubMedia::heroSrc());
        $this->assertContains('dashboard', collect($shots)->pluck('key')->all());
        $this->assertContains('contabilidade', collect($shots)->pluck('key')->all());
    }

    public function test_seo_builder_for_products_pages(): void
    {
        $products = app(\App\Services\Seo\SeoBuilder::class)->forProducts();
        $this->assertStringContainsString('Produtos', $products['title']);
        $this->assertStringContainsString('/produtos', $products['canonical']);

        foreach (array_keys(config('sigesc_products.products', [])) as $slug) {
            $seo = app(\App\Services\Seo\SeoBuilder::class)->forEcosystemProduct($slug);
            $this->assertStringContainsString('/produtos/'.$slug, $seo['canonical']);
            $types = collect($seo['json_ld'] ?? [])->pluck('@type')->all();
            $this->assertContains('FAQPage', $types, "Missing FAQPage on {$slug}");
            $this->assertContains('SoftwareApplication', $types, "Missing SoftwareApplication on {$slug}");
            $this->assertContains('Product', $types, "Missing Product schema on {$slug}");
            $this->assertContains('BreadcrumbList', $types, "Missing BreadcrumbList on {$slug}");
        }
    }

    public function test_product_config_urls(): void
    {
        $this->assertStringContainsString('clinic.sisgesc.net', (string) config('sigesc.clinic_url'));
        $this->assertStringContainsString('hub.sisgesc.net', (string) config('sigesc.hub_url'));
    }

    public function test_crawler_hospitalar_page_has_rich_seo(): void
    {
        $response = $this->withHeaders([
            'User-Agent' => 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        ])->get('/produtos/hospitalar');

        $response->assertOk();
        $html = $response->getContent();

        $this->assertStringContainsString('Hospitalar', $html);
        $this->assertStringContainsString('clinic.sisgesc.net', $html);
        $this->assertStringContainsString('/img/produtos/hospitalar/dashboard.png', $html);
        $this->assertStringContainsString('SoftwareApplication', $html);
        $this->assertStringContainsString('Conteúdo indexável gerado no servidor', $html);
        $this->assertStringNotContainsString('data-page=', $html);
    }

    public function test_crawler_hub_page_has_rich_seo(): void
    {
        $response = $this->withHeaders([
            'User-Agent' => 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
        ])->get('/produtos/hub');

        $response->assertOk();
        $html = $response->getContent();

        $this->assertStringContainsString('HUB', $html);
        $this->assertStringContainsString('hub.sisgesc.net', $html);
        $this->assertStringContainsString('contabilidade', mb_strtolower($html));
        $this->assertStringContainsString('/img/produtos/hub/dashboard.png', $html);
        $this->assertStringContainsString('SoftwareApplication', $html);
        $this->assertStringNotContainsString('data-page=', $html);
    }

    public function test_human_products_pages_use_inertia(): void
    {
        $this->get('/produtos')->assertOk()->assertInertia(fn ($page) => $page
            ->component('produtos/index')
            ->has('seo')
            ->has('prerender')
            ->has('products')
        );

        foreach (array_keys(config('sigesc_products.products', [])) as $slug) {
            $this->get('/produtos/'.$slug)->assertOk()->assertInertia(fn ($page) => $page
                ->component('produtos/'.$slug)
                ->has('product')
                ->where('product.slug', $slug)
                ->has('product.screenshots')
            );
        }
    }
}
