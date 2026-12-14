<?php

namespace App\Http\Controllers\public;

use App\Http\Controllers\Controller;
use App\Models\AiContent\Article;
use App\Models\Careers\JobListing;
use App\Models\Post;
use App\Support\ComercialMedia;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Cache;

class SitemapController extends Controller
{
    public function index(): Response
    {
        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');

        $homeImages = collect(ComercialMedia::all())
            ->take(6)
            ->map(fn (array $shot) => [
                'loc' => $base.'/'.ltrim($shot['src'], '/'),
                'title' => 'SIGESC Comercial — '.$shot['title'],
                'caption' => $shot['alt'] ?: $shot['summary'],
            ])
            ->all();

        $staticUrls = [
            ['loc' => $base.'/', 'changefreq' => 'weekly', 'priority' => '1.0', 'images' => $homeImages],
            ['loc' => $base.'/produtos', 'changefreq' => 'weekly', 'priority' => '0.95'],
        ];

        foreach (config('sigesc_products.products', []) as $slug => $prod) {
            $mediaClass = $prod['media_class'] ?? null;
            $prodImages = [];
            if (is_string($mediaClass) && class_exists($mediaClass) && method_exists($mediaClass, 'all')) {
                foreach ($mediaClass::all() as $shot) {
                    if (! empty($shot['src'])) {
                        $prodImages[] = [
                            'loc' => $base.'/'.ltrim($shot['src'], '/'),
                            'title' => ($prod['name'] ?? 'SIGESC').' — '.($shot['title'] ?? ''),
                            'caption' => $shot['alt'] ?? ($shot['summary'] ?? ''),
                        ];
                    }
                }
            }

            $staticUrls[] = [
                'loc' => $base.'/produtos/'.$slug,
                'changefreq' => 'weekly',
                'priority' => $slug === 'comercial' ? '0.95' : '0.9',
                'images' => $prodImages,
            ];
        }

        $staticUrls = array_merge($staticUrls, [
            ['loc' => $base.'/solutions', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['loc' => $base.'/prices', 'changefreq' => 'monthly', 'priority' => '0.9'],
            ['loc' => $base.'/parceria', 'changefreq' => 'monthly', 'priority' => '0.9'],
            ['loc' => $base.'/carreiras', 'changefreq' => 'weekly', 'priority' => '0.85'],
            ['loc' => $base.'/sobre', 'changefreq' => 'monthly', 'priority' => '0.85'],
            ['loc' => $base.'/blog/posts', 'changefreq' => 'daily', 'priority' => '0.9'],
            ['loc' => $base.'/pergunte-ao-especialista', 'changefreq' => 'weekly', 'priority' => '0.85'],
            ['loc' => $base.'/calculadoras', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['loc' => $base.'/gerador-de-fatura', 'changefreq' => 'weekly', 'priority' => '0.95'],
            ['loc' => $base.'/gerador-de-codigo-barras', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['loc' => $base.'/modelos-de-fatura', 'changefreq' => 'weekly', 'priority' => '0.9'],
            ['loc' => $base.'/contact', 'changefreq' => 'monthly', 'priority' => '0.7'],
            ['loc' => $base.'/downloads', 'changefreq' => 'monthly', 'priority' => '0.7'],
            ['loc' => $base.'/shop', 'changefreq' => 'monthly', 'priority' => '0.6'],
            ['loc' => $base.'/clients/depoiments', 'changefreq' => 'monthly', 'priority' => '0.6'],
            ['loc' => $base.'/resources/help', 'changefreq' => 'monthly', 'priority' => '0.5'],
            ['loc' => $base.'/resources/faq', 'changefreq' => 'monthly', 'priority' => '0.5'],
            ['loc' => $base.'/resources/privacy', 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => $base.'/resources/terms', 'changefreq' => 'yearly', 'priority' => '0.3'],
            // GEO / AI discovery surfaces (explicitly expected by GeoDiscoveryTest)
            ['loc' => $base.'/feed.xml', 'changefreq' => 'hourly', 'priority' => '0.5'],
            ['loc' => $base.'/llms.txt', 'changefreq' => 'monthly', 'priority' => '0.5'],
            ['loc' => $base.'/llms-full.txt', 'changefreq' => 'monthly', 'priority' => '0.5'],
            ['loc' => $base.'/ai.txt', 'changefreq' => 'monthly', 'priority' => '0.4'],
            ['loc' => $base.'/agents.md', 'changefreq' => 'monthly', 'priority' => '0.4'],
            ['loc' => $base.'/humans.txt', 'changefreq' => 'yearly', 'priority' => '0.3'],
            ['loc' => $base.'/.well-known/security.txt', 'changefreq' => 'yearly', 'priority' => '0.2'],
            ['loc' => $base.'/.well-known/ai-plugin.json', 'changefreq' => 'yearly', 'priority' => '0.3'],
        ]);

        foreach (config('sigesc_modules', []) as $module) {
            if (! empty($module['slug'])) {
                $modImages = [];
                foreach (($module['screenshots'] ?? []) as $shot) {
                    if (! empty($shot['src'])) {
                        $modImages[] = [
                            'loc' => $base.'/'.ltrim($shot['src'], '/'),
                            'title' => ($module['name'] ?? 'SIGESC').' — '.($shot['title'] ?? ''),
                            'caption' => $shot['alt'] ?? ($shot['summary'] ?? ''),
                        ];
                    }
                }
                if ($modImages === [] && ! empty($module['image'])) {
                    $modImages[] = [
                        'loc' => $base.'/'.ltrim($module['image'], '/'),
                        'title' => 'SIGESC Comercial — '.$module['name'],
                        'caption' => $module['description'] ?? $module['name'],
                    ];
                }

                $staticUrls[] = [
                    'loc' => $base.'/modules/'.$module['slug'],
                    'changefreq' => ! empty($module['is_new']) ? 'weekly' : 'monthly',
                    'priority' => ! empty($module['is_new']) ? '0.85' : '0.75',
                    'images' => $modImages,
                ];
            }
        }

        foreach (config('invoice_templates.templates', []) as $tpl) {
            if (! empty($tpl['slug'])) {
                $staticUrls[] = [
                    'loc' => $base.'/modelos-de-fatura/'.$tpl['slug'],
                    'changefreq' => 'monthly',
                    'priority' => '0.65',
                ];
            }
        }

        $posts = Cache::remember('sitemap_blog_posts', 900, function () {
            return Post::published()
                ->orderByDesc('publish_date')
                ->get(['slug', 'title', 'publish_date', 'updated_at', 'image']);
        });

        $aiArticles = Cache::remember('sitemap_ai_articles', 900, function () {
            return Article::published()
                ->orderByDesc('published_at')
                ->get(['slug', 'title', 'published_at', 'updated_at', 'featured_image']);
        });

        $careerJobs = Cache::remember('sitemap_career_jobs', 600, function () {
            return JobListing::query()
                ->publiclyVisible()
                ->orderByDesc('published_at')
                ->get(['slug', 'title', 'published_at', 'updated_at']);
        });

        foreach ($careerJobs as $job) {
            $staticUrls[] = [
                'loc' => $base.'/carreiras/'.$job->slug,
                'changefreq' => 'weekly',
                'priority' => '0.7',
                'lastmod' => optional($job->updated_at ?? $job->published_at)?->toAtomString(),
            ];
        }

        $xml = view('seo.sitemap', [
            'base' => $base,
            'staticUrls' => $staticUrls,
            'posts' => $posts,
            'aiArticles' => $aiArticles,
        ])->render();

        return response($xml, 200)
            ->header('Content-Type', 'application/xml; charset=UTF-8')
            ->header('X-Robots-Tag', 'noarchive');
    }
}
