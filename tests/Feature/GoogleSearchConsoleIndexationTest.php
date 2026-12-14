<?php

namespace Tests\Feature;

use App\Models\Post;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class GoogleSearchConsoleIndexationTest extends TestCase
{
    use RefreshDatabase;

    protected array $googlebotHeaders = [
        'User-Agent' => 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    ];

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        Cache::flush();
    }

    public function test_blog_pagination_uses_self_referencing_canonicals_prev_next_and_handles_edge_pages(): void
    {
        // Create 21 published posts -> 3 pages (9 per page: 9 + 9 + 3)
        for ($i = 1; $i <= 21; $i++) {
            Post::create([
                'title' => "Artigo Fiscal AGT Angola #{$i}",
                'slug' => "artigo-fiscal-agt-angola-{$i}",
                'excerpt' => "Resumo detalhado sobre faturação eletrónica AGT #{$i}.",
                'meta_description' => "Guia prático AGT #{$i} em Angola.",
                'content' => "<p>Conteúdo completo sobre compliance fiscal AGT #{$i}.</p>",
                'image' => '/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png',
                'category' => $i % 2 === 0 ? 'AGT' : 'Gestão Comercial',
                'author_name' => 'Equipa SIGESC',
                'author_avatar' => '/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png',
                'author_role' => 'Especialista Fiscal',
                'publish_date' => Carbon::today()->subDays($i),
                'read_time' => 5,
                'tags' => ['AGT', 'Angola', 'SIGESC'],
                'is_featured' => $i === 1,
                'is_published' => true,
            ]);
        }

        // ?page=1 must 301 redirect to /blog/posts so no duplicate page-1 alternate exists
        $this->withHeaders($this->googlebotHeaders)
            ->get('/blog/posts?page=1')
            ->assertRedirect('/blog/posts')
            ->assertStatus(301);

        // Page 1: canonical is https://sisgesc.net/blog/posts, has rel=next to ?page=2, no ?page=1 link
        $p1 = $this->withHeaders($this->googlebotHeaders)->get('/blog/posts');
        $p1->assertOk();
        $p1->assertHeader('X-Robots-Tag', 'index, follow');
        $html1 = $p1->getContent();
        $this->assertStringContainsString('<link rel="canonical" href="https://sisgesc.net/blog/posts">', $html1);
        $this->assertStringContainsString('<link rel="next" href="https://sisgesc.net/blog/posts?page=2">', $html1);
        $this->assertStringNotContainsString('rel="prev"', $html1);
        $this->assertStringNotContainsString('?page=1"', $html1);

        // Page 2 (crawler + Inertia human): self-referencing canonical ?page=2, unique title, prev=/blog/posts, next=?page=3
        $p2 = $this->withHeaders($this->googlebotHeaders)->get('/blog/posts?page=2');
        $p2->assertOk();
        $p2->assertHeader('X-Robots-Tag', 'index, follow');
        $html2 = $p2->getContent();
        $this->assertStringContainsString('<link rel="canonical" href="https://sisgesc.net/blog/posts?page=2">', $html2);
        $this->assertStringContainsString('hreflang="pt-AO" href="https://sisgesc.net/blog/posts?page=2"', $html2);
        $this->assertStringContainsString('<link rel="prev" href="https://sisgesc.net/blog/posts">', $html2);
        $this->assertStringContainsString('<link rel="next" href="https://sisgesc.net/blog/posts?page=3">', $html2);
        $this->assertStringContainsString('Página 2', $html2);

        $humanP2 = $this->get('/blog/posts?page=2');
        $humanP2->assertOk();
        $this->assertStringContainsString('<link rel="canonical" href="https://sisgesc.net/blog/posts?page=2">', $humanP2->getContent());

        // Page 3 (last page): self-referencing canonical ?page=3, prev=?page=2, no rel=next
        $p3 = $this->withHeaders($this->googlebotHeaders)->get('/blog/posts?page=3');
        $p3->assertOk();
        $html3 = $p3->getContent();
        $this->assertStringContainsString('<link rel="canonical" href="https://sisgesc.net/blog/posts?page=3">', $html3);
        $this->assertStringContainsString('<link rel="prev" href="https://sisgesc.net/blog/posts?page=2">', $html3);
        $this->assertStringNotContainsString('rel="next"', $html3);

        // Out-of-range or invalid page parameters return 404 (no thin empty 200 duplicate pages)
        foreach (['/blog/posts?page=4', '/blog/posts?page=12', '/blog/posts?page=19', '/blog/posts?page=0', '/blog/posts?page=-2', '/blog/posts?page=abc'] as $invalidUrl) {
            $this->withHeaders($this->googlebotHeaders)->get($invalidUrl)->assertNotFound();
        }

        // Filtered facets emit noindex,follow without conflicting canonical tag
        foreach (['/blog/posts?category=AGT', '/blog/posts?search=fiscal', '/blog/posts?sort=popular'] as $filteredUrl) {
            $filtered = $this->withHeaders($this->googlebotHeaders)->get($filteredUrl);
            $filtered->assertOk();
            $filtered->assertHeader('X-Robots-Tag', 'noindex, follow');
            $fHtml = $filtered->getContent();
            $this->assertStringContainsString('content="noindex,follow"', $fHtml);
            $this->assertStringNotContainsString('<link rel="canonical"', $fHtml);
            $this->assertStringNotContainsString('hreflang=', $fHtml);
        }

        // Internal JSON feed emits X-Robots-Tag: noindex, nofollow
        $this->getJson('/blog/posts/data')
            ->assertOk()
            ->assertHeader('X-Robots-Tag', 'noindex, nofollow');
    }

    public function test_every_html_url_in_sitemap_returns_200_with_exact_1_to_1_self_referencing_canonical(): void
    {
        Http::fake([
            'bo.sisgesc.net/*' => Http::response(['plans' => []], 200),
        ]);

        Post::create([
            'title' => 'Guia SAF-T Angola 2026',
            'slug' => 'guia-saft-angola-2026',
            'excerpt' => 'Como validar o ficheiro SAF-T AO na AGT.',
            'content' => '<p>Explicação técnica completa do SAF-T AO.</p>',
            'image' => '/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png',
            'category' => 'AGT',
            'author_name' => 'Equipa SIGESC',
            'author_avatar' => '/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png',
            'author_role' => 'Fiscal',
            'publish_date' => Carbon::today(),
            'read_time' => 4,
            'tags' => ['SAF-T', 'AGT'],
            'is_published' => true,
        ]);

        Cache::flush();

        $sitemapResponse = $this->get('/sitemap.xml');
        $sitemapResponse->assertOk();

        $xml = simplexml_load_string($sitemapResponse->getContent());
        $this->assertNotFalse($xml, 'sitemap.xml must be valid XML');

        $seenLocs = [];
        foreach ($xml->url as $urlNode) {
            $loc = (string) $urlNode->loc;
            $this->assertNotEmpty($loc);
            $this->assertArrayNotHasKey($loc, $seenLocs, "Duplicate URL in sitemap.xml: {$loc}");
            $seenLocs[$loc] = true;

            $path = parse_url($loc, PHP_URL_PATH) ?: '/';

            // Skip raw non-HTML machine discovery files
            if (preg_match('/\.(xml|txt|md|json)$/', $path)) {
                $this->get($path)->assertOk();
                continue;
            }

            $expectedCanonical = rtrim($loc, '/');
            if ($expectedCanonical === '') {
                $expectedCanonical = 'https://sisgesc.net';
            }

            // Test both Googlebot crawler HTML and human Inertia SSR head
            foreach ([$this->googlebotHeaders, []] as $headers) {
                $res = $this->withHeaders($headers)->get($path);
                $res->assertOk();
                $res->assertHeader('X-Robots-Tag', 'index, follow');

                $html = $res->getContent();
                $this->assertMatchesRegularExpression(
                    '/<meta\s+name="robots"\s+content="index,follow[^"]*"/i',
                    $html,
                    "Expected index,follow robots meta on {$path}"
                );
                $this->assertMatchesRegularExpression(
                    '/<link\s+rel="canonical"\s+href="'.preg_quote($expectedCanonical, '/').'"\s*\/?>/i',
                    $html,
                    "Expected exact self-referencing canonical {$expectedCanonical} on {$path}"
                );
            }
        }

        $this->assertGreaterThan(55, count($seenLocs));
    }

    public function test_alias_and_utility_routes_preserve_utms_on_301_or_emit_clean_noindex(): void
    {
        $clinicaRedirect = $this->get('/produtos/clinica?utm_source=google&utm_campaign=saude');
        $clinicaRedirect->assertStatus(301);
        $location = (string) $clinicaRedirect->headers->get('Location');
        $this->assertStringContainsString('/produtos/hospitalar?', $location);
        $this->assertStringContainsString('utm_source=google', $location);
        $this->assertStringContainsString('utm_campaign=saude', $location);

        $this->get('/whatsapp-omnicanal?utm_source=meta')
            ->assertRedirect('/modules/whatsapp-e-omnicanal?utm_source=meta')
            ->assertStatus(301);

        $this->get('/shop/index')
            ->assertRedirect('/shop')
            ->assertStatus(301);

        foreach (['/auth', '/login', '/register', '/auth/register', '/forgot-password', '/payments'] as $utilityPath) {
            $res = $this->get($utilityPath);
            $res->assertOk();
            $html = $res->getContent();
            $this->assertStringContainsString('noindex,nofollow', $html, "Missing noindex,nofollow on {$utilityPath}");
            $this->assertStringNotContainsString('<link rel="canonical"', $html, "noindex page {$utilityPath} must not emit canonical");
        }
    }
}
