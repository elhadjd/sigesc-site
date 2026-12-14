<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CrmModulePageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
    }

    public function test_crm_is_listed_in_module_catalog(): void
    {
        $slugs = collect(config('sigesc_modules'))->pluck('slug');
        $this->assertTrue($slugs->contains('crm'));
    }

    public function test_crm_screenshots_resolve_short_aliases(): void
    {
        $shots = \App\Support\CrmScreenshots::all();

        $this->assertNotEmpty($shots);
        $this->assertSame('/img/comercial/crm-funil-vendas-kanban-gestao-comercial-sigesc-angola.png', \App\Support\CrmScreenshots::heroSrc());
    }

    public function test_seo_builder_for_crm_has_faq_and_software_schema(): void
    {
        $seo = app(\App\Services\Seo\SeoBuilder::class)->forModule('crm');

        $this->assertStringContainsString('CRM', $seo['title']);
        $this->assertStringContainsString('/modules/crm', $seo['canonical']);

        $types = collect($seo['json_ld'] ?? [])->pluck('@type')->all();
        $this->assertContains('FAQPage', $types);
        $this->assertContains('SoftwareApplication', $types);
        $this->assertContains('BreadcrumbList', $types);
    }
}
