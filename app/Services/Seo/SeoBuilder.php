<?php

namespace App\Services\Seo;

use App\Models\Post;
use Illuminate\Support\Str;

class SeoBuilder
{
    public function siteUrl(string $path = ''): string
    {
        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');
        if ($path === '' || $path === '/') {
            return $base;
        }
        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }

        return $base.'/'.ltrim($path, '/');
    }

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    public function defaults(array $overrides = []): array
    {
        $siteName = 'SIGESC';
        $url = $this->siteUrl();
        $geo = app(GeoManifest::class);
        $coreLd = $geo->coreJsonLd();

        $overrideJsonLd = null;
        if (array_key_exists('json_ld', $overrides)) {
            $overrideJsonLd = $overrides['json_ld'];
            unset($overrides['json_ld']);
        }

        $base = [
            'site_name' => $siteName,
            'title' => 'SIGESC — Software de Gestão e Faturação Certificado AGT em Angola',
            'description' => (string) (config('geo.brand.description') ?: 'O SIGESC é o software de gestão comercial e faturação eletrónica certificado pela AGT para empresas em Angola. Gira PDV, stock, finanças, RH e compras numa única plataforma.'),
            'keywords' => $geo->keywordsCsv(),
            'canonical' => $url,
            'og_type' => 'website',
            'og_image' => config('sigesc.social_og_image', $url.\App\Support\ComercialMedia::heroSrc()),
            'robots' => 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
            'twitter_card' => 'summary_large_image',
            'locale' => 'pt_AO',
            'agt_certification_number' => config('geo.certification.number', config('sigesc.agt_certification.number', 'FE/323/AGT/2026')),
            'geo_links' => $geo->headLinks(),
            'pagination_links' => [],
            'json_ld' => $coreLd,
        ];

        $merged = array_replace_recursive($base, $overrides);

        if (array_key_exists('pagination_links', $overrides) && is_array($overrides['pagination_links'])) {
            $merged['pagination_links'] = array_values($overrides['pagination_links']);
        }

        if (is_array($overrideJsonLd)) {
            $merged['json_ld'] = array_values(array_merge($coreLd, $overrideJsonLd));
        }

        return $merged;
    }

    /**
     * @return array<string, mixed>
     */
    public function forBlogIndex(int $currentPage = 1, int $lastPage = 1, bool $isFiltered = false): array
    {
        $indexUrl = $this->siteUrl('/blog/posts');
        $currentPage = max(1, $currentPage);
        $lastPage = max($currentPage, $lastPage);

        $canonical = (! $isFiltered && $currentPage > 1)
            ? $indexUrl.'?page='.$currentPage
            : $indexUrl;

        $title = (! $isFiltered && $currentPage > 1)
            ? "Blog SIGESC — Página {$currentPage} | Faturação Eletrónica AGT e Gestão Comercial em Angola"
            : 'Blog SIGESC | Faturação Eletrónica AGT e Gestão Comercial em Angola';

        $description = (! $isFiltered && $currentPage > 1)
            ? "Página {$currentPage} de {$lastPage} do Blog SIGESC — Artigos sobre faturação eletrónica AGT, compliance fiscal e software de gestão comercial para empresas em Angola."
            : 'Artigos semanais sobre faturação eletrónica AGT, compliance fiscal e software de gestão comercial para empresas em Angola.';

        $paginationLinks = [];
        if (! $isFiltered) {
            if ($currentPage > 1) {
                $paginationLinks[] = [
                    'rel' => 'prev',
                    'href' => $currentPage === 2 ? $indexUrl : $indexUrl.'?page='.($currentPage - 1),
                ];
            }
            if ($currentPage < $lastPage) {
                $paginationLinks[] = [
                    'rel' => 'next',
                    'href' => $indexUrl.'?page='.($currentPage + 1),
                ];
            }
        }

        $overrides = [
            'title' => $title,
            'description' => $description,
            'keywords' => 'blog SIGESC, AGT, faturação eletrónica, gestão comercial Angola, ERP',
            'canonical' => $canonical,
            'og_type' => 'website',
            'pagination_links' => $paginationLinks,
            'json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'Blog',
                    'name' => (! $isFiltered && $currentPage > 1) ? "Blog SIGESC — Página {$currentPage}" : 'Blog SIGESC',
                    'url' => $canonical,
                    'description' => $description,
                    'publisher' => [
                        '@type' => 'Organization',
                        'name' => 'SIGESC',
                        'logo' => [
                            '@type' => 'ImageObject',
                            'url' => config('sigesc.logo_url'),
                        ],
                    ],
                ],
            ],
        ];

        if ($isFiltered) {
            $overrides['robots'] = 'noindex,follow';
        }

        return $this->defaults($overrides);
    }

    /**
     * @return array<string, mixed>
     */
    public function forPost(Post $post): array
    {
        $url = $this->siteUrl('/blog/posts/'.$post->slug);
        $image = $this->absoluteUrl($post->image);
        $description = $post->meta_description ?: $post->excerpt;
        $title = $post->meta_title ?: $post->title;
        $keywords = collect($post->tags ?? [])->implode(', ');

        $articleLd = [
            '@context' => 'https://schema.org',
            '@type' => 'BlogPosting',
            'mainEntityOfPage' => [
                '@type' => 'WebPage',
                '@id' => $url,
            ],
            'headline' => Str::limit($title, 110, ''),
            'description' => $description,
            'image' => array_values(array_filter(array_merge(
                [$image],
                collect($post->media ?? [])
                    ->where('type', 'image')
                    ->pluck('url')
                    ->map(fn ($u) => $this->absoluteUrl($u))
                    ->all()
            ))),
            'datePublished' => optional($post->publish_date)->toAtomString(),
            'dateModified' => optional($post->updated_at)->toAtomString(),
            'author' => [
                '@type' => 'Person',
                'name' => $post->author_name,
            ],
            'publisher' => [
                '@type' => 'Organization',
                'name' => 'SIGESC',
                'logo' => [
                    '@type' => 'ImageObject',
                    'url' => config('sigesc.logo_url'),
                ],
            ],
            'articleSection' => $post->category,
            'keywords' => $keywords,
            'wordCount' => str_word_count(strip_tags((string) $post->content)),
            'inLanguage' => 'pt-AO',
        ];

        $breadcrumbLd = [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => [
                [
                    '@type' => 'ListItem',
                    'position' => 1,
                    'name' => 'Início',
                    'item' => $this->siteUrl(),
                ],
                [
                    '@type' => 'ListItem',
                    'position' => 2,
                    'name' => 'Blog',
                    'item' => $this->siteUrl('/blog/posts'),
                ],
                [
                    '@type' => 'ListItem',
                    'position' => 3,
                    'name' => $post->title,
                    'item' => $url,
                ],
            ],
        ];

        $videoLd = collect($post->media ?? [])
            ->where('type', 'video')
            ->map(function (array $video) use ($post, $image) {
                return [
                    '@context' => 'https://schema.org',
                    '@type' => 'VideoObject',
                    'name' => $video['title'] ?? $post->title,
                    'description' => $post->excerpt,
                    'thumbnailUrl' => [$image],
                    'contentUrl' => $video['url'] ?? null,
                    'embedUrl' => $video['embed_url'] ?? null,
                    'uploadDate' => optional($post->publish_date)->toAtomString(),
                ];
            })
            ->values()
            ->all();

        return $this->defaults([
            'title' => $title.' | Blog SIGESC',
            'description' => $description,
            'keywords' => $keywords !== '' ? $keywords : null,
            'canonical' => $url,
            'og_type' => 'article',
            'og_image' => $image,
            'article' => [
                'published_time' => optional($post->publish_date)->toAtomString(),
                'modified_time' => optional($post->updated_at)->toAtomString(),
                'author' => $post->author_name,
                'section' => $post->category,
                'tags' => $post->tags ?? [],
            ],
            'json_ld' => array_values(array_filter(array_merge([$articleLd, $breadcrumbLd], $videoLd))),
        ]);
    }

    /**
     * Generic marketing / content page SEO.
     *
     * @param  array{title: string, description: string, path?: string, keywords?: string, og_type?: string}  $page
     * @return array<string, mixed>
     */
    public function forPage(array $page): array
    {
        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');
        $path = $page['path'] ?? '/';
        $canonical = str_starts_with($path, 'http') ? $path : $base.'/'.ltrim($path, '/');
        $canonical = rtrim($canonical, '/') ?: $base;

        $jsonLd = [
            [
                '@context' => 'https://schema.org',
                '@type' => 'WebPage',
                'name' => $page['title'],
                'description' => $page['description'],
                'url' => $canonical,
                'isPartOf' => [
                    '@type' => 'WebSite',
                    'name' => 'SIGESC',
                    'url' => $base,
                ],
                'inLanguage' => 'pt-AO',
            ],
        ];

        if (! empty($page['faq']) && is_array($page['faq'])) {
            $jsonLd[] = $this->faqPageJsonLd($page['faq']);
        }

        if (! empty($page['extra_json_ld']) && is_array($page['extra_json_ld'])) {
            $jsonLd = array_values(array_merge($jsonLd, $page['extra_json_ld']));
        }

        $payload = [
            'title' => $page['title'],
            'description' => $page['description'],
            'keywords' => $page['keywords'] ?? null,
            'canonical' => $canonical,
            'og_type' => $page['og_type'] ?? 'website',
            'json_ld' => $jsonLd,
        ];

        if (! empty($page['og_image'])) {
            $payload['og_image'] = $this->absoluteUrl((string) $page['og_image']);
        }

        if (! empty($page['robots'])) {
            $payload['robots'] = $page['robots'];
        }

        return $this->defaults($payload);
    }

    public function forHome(): array
    {
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');

        return $this->forPage([
            'title' => "SIGESC — Software de Faturação Certificado AGT {$agt} em Angola",
            'description' => "Software de faturação certificado pela AGT em Angola (n.º {$agt}). PDV, stock, finanças, dropshipping e faturação eletrónica para PME — numa só plataforma.",
            'path' => '/',
            'keywords' => app(GeoManifest::class)->keywordsCsv(),
            'faq' => config('geo.faqs', []),
        ]);
    }

    public function forAbout(): array
    {
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');
        $price = config('geo.partnership.price_formatted', '40.000 Kz');

        return $this->forPage([
            'title' => "Sobre o SIGESC | Software de Faturação Certificado AGT {$agt}",
            'description' => "Conheça o SIGESC: software de faturação certificado pela AGT em Angola (n.º {$agt}). ERP/PDV, stock, finanças e e-commerce. Parceria {$price}/mês com licenças ilimitadas; Freelancer com comissão.",
            'path' => '/sobre',
            'keywords' => app(GeoManifest::class)->keywordsCsv(),
            'faq' => config('geo.faqs', []),
        ]);
    }

    public function forSolutions(): array
    {
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');
        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');

        return $this->forPage([
            'title' => "Soluções e Módulos SIGESC | Faturação Eletrónica AGT {$agt}, WhatsApp, IA Marketing, PDV & Contratos",
            'description' => "Explore os 21 módulos integrados do SIGESC Comercial em Angola: Faturação Eletrónica AGT ({$agt}), WhatsApp, Facebook Shopping, SIGESC AI Marketing, Telefonia, PDV, Stock, Tesouraria, RH, Contratos e Relatórios.",
            'path' => '/solutions',
            'og_image' => $base.\App\Support\ComercialMedia::heroSrc(),
            'keywords' => app(GeoManifest::class)->keywordsCsv(),
            'faq' => array_slice(config('geo.faqs', []), 0, 4),
        ]);
    }

    public function forModule(string $moduleNameOrSlug): array
    {
        $content = app(PublicPageContent::class);
        $resolved = $content->resolveModule($moduleNameOrSlug);
        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');

        if (! $resolved) {
            $slug = Str::slug($moduleNameOrSlug);

            return $this->forPage([
                'title' => "Módulo {$moduleNameOrSlug} | SIGESC Angola",
                'description' => "Conheça o módulo {$moduleNameOrSlug} integrado ao ERP SIGESC Comercial certificado pela AGT ({$agt}) em Angola.",
                'path' => '/modules/'.$slug,
                'og_image' => $base.\App\Support\ComercialMedia::heroSrc(),
                'keywords' => "SIGESC {$moduleNameOrSlug}, módulo gestão, software Angola",
            ]);
        }

        $slug = $resolved['slug'];
        $url = $base.'/modules/'.$slug;
        $image = $base.($resolved['image'] ?? \App\Support\ComercialMedia::heroSrc());

        $screenshotLd = collect($resolved['screenshots'] ?? [])
            ->filter(fn ($s) => ! empty($s['src']))
            ->values()
            ->map(fn (array $s, int $idx) => [
                '@type' => 'ImageObject',
                'contentUrl' => $base.'/'.ltrim((string) $s['src'], '/'),
                'url' => $base.'/'.ltrim((string) $s['src'], '/'),
                'name' => 'SIGESC Comercial — '.($s['title'] ?? $resolved['name']),
                'caption' => $s['alt'] ?? ($s['summary'] ?? $resolved['name']),
                'description' => $s['summary'] ?? $resolved['description'],
                'width' => 1440,
                'height' => 900,
                'inLanguage' => 'pt-AO',
                'representativeOfPage' => $idx === 0,
            ])
            ->all();

        return $this->forPage([
            'title' => "{$resolved['name']} | SIGESC Comercial Angola (AGT {$agt})",
            'description' => $resolved['description'],
            'path' => '/modules/'.$slug,
            'og_image' => $image,
            'keywords' => $resolved['keywords'] ?? "SIGESC {$resolved['name']}, software gestão Angola",
            'faq' => $resolved['faqs'] ?? [],
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'SoftwareApplication',
                    'name' => 'SIGESC — '.$resolved['name'],
                    'applicationCategory' => 'BusinessApplication',
                    'operatingSystem' => 'Web, Windows, macOS, Android, iOS',
                    'inLanguage' => 'pt-AO',
                    'description' => $resolved['description'],
                    'url' => $url,
                    'image' => $image,
                    'screenshot' => $screenshotLd !== [] ? $screenshotLd : [$image],
                    'offers' => [
                        '@type' => 'AggregateOffer',
                        'url' => $base.'/prices',
                        'priceCurrency' => 'AOA',
                        'lowPrice' => '15000',
                        'highPrice' => '28500',
                        'offerCount' => 3,
                        'availability' => 'https://schema.org/InStock',
                    ],
                    'featureList' => $resolved['highlights'] ?? [],
                ],
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'BreadcrumbList',
                    'itemListElement' => [
                        [
                            '@type' => 'ListItem',
                            'position' => 1,
                            'name' => 'Início',
                            'item' => $base,
                        ],
                        [
                            '@type' => 'ListItem',
                            'position' => 2,
                            'name' => 'Soluções & Módulos',
                            'item' => $base.'/solutions',
                        ],
                        [
                            '@type' => 'ListItem',
                            'position' => 3,
                            'name' => $resolved['name'],
                            'item' => $url,
                        ],
                    ],
                ],
            ],
        ]);
    }

    public function forMarketplace(): array
    {
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');
        $hero = \App\Support\MarketplaceMedia::heroSrc();
        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');
        $url = $base.'/modules/marketplace';
        $marketplaceUrl = (string) config('sigesc.marketplace_home_url', 'https://marketplace.sisgesc.net/marketplace');

        $faqs = [
            [
                'question' => 'O que é o Marketplace SIGESC?',
                'answer' => 'É a área pública onde empresas e pessoas singulares listam o negócio por cidade, publicam produtos ou serviços, e os clientes pesquisam, compram ou agendam online em marketplace.sisgesc.net.',
            ],
            [
                'question' => 'Quem pode listar no Marketplace?',
                'answer' => 'Empresas e pessoas singulares podem criar o perfil do negócio e publicar produtos ou serviços na cidade onde se encontram.',
            ],
            [
                'question' => 'Os clientes precisam do software SIGESC para comprar?',
                'answer' => 'Não. Os clientes acedem ao Marketplace na internet, encontram o negócio e podem comprar produtos ou agendar serviços sem instalar o painel SIGESC.',
            ],
            [
                'question' => 'Onde aceder ao Marketplace?',
                'answer' => 'Em '.$marketplaceUrl.' — também a partir desta página de apresentação no site sisgesc.net.',
            ],
            [
                'question' => 'O Marketplace está ligado ao SIGESC certificado AGT?',
                'answer' => "Sim. Faz parte do ecossistema SIGESC, software de faturação eletrónica certificado pela AGT (n.º {$agt}), para PME e negócios em Angola.",
            ],
        ];

        $payload = [
            'title' => 'Marketplace SIGESC | Empresas, Produtos e Serviços Locais em Angola',
            'description' => 'Marketplace SIGESC: liste a sua empresa, publique produtos e serviços na sua cidade. Clientes pesquisam, compram e agendam online em marketplace.sisgesc.net — descoberta local para PME em Angola.',
            'path' => '/modules/marketplace',
            'keywords' => implode(', ', [
                'marketplace Angola',
                'marketplace local Angola',
                'marketplace SIGESC',
                'comprar online Angola',
                'agendar serviços online Angola',
                'empresas perto de mim Angola',
                'diretório de empresas Luanda',
                'vender produtos online Angola',
                'serviços locais Angola',
                'marketplace PME Angola',
                'negócios locais online',
                'marketplace.sisgesc.net',
                'encontrar empresas Angola',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'SoftwareApplication',
                    'name' => 'SIGESC Marketplace',
                    'applicationCategory' => 'BusinessApplication',
                    'operatingSystem' => 'Web',
                    'description' => 'Marketplace local do SIGESC: listagem de empresas, produtos e serviços por cidade; compras e agendamentos online em Angola.',
                    'url' => $url,
                    'sameAs' => [$marketplaceUrl, 'https://marketplace.sisgesc.net'],
                    'image' => $hero ? $base.$hero : config('sigesc.logo_url'),
                    'offers' => [
                        '@type' => 'Offer',
                        'url' => $marketplaceUrl,
                        'priceCurrency' => 'AOA',
                        'availability' => 'https://schema.org/InStock',
                        'areaServed' => [
                            '@type' => 'Country',
                            'name' => 'Angola',
                        ],
                    ],
                    'featureList' => [
                        'Listagem de empresas e negócios locais',
                        'Publicação de produtos e serviços por cidade',
                        'Pesquisa por categorias e localização',
                        'Compras online',
                        'Agendamento de serviços',
                    ],
                ],
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'WebSite',
                    'name' => 'SIGESC Marketplace',
                    'url' => 'https://marketplace.sisgesc.net',
                    'description' => 'Descubra empresas, produtos e serviços locais no Marketplace SIGESC.',
                    'inLanguage' => ['pt-AO', 'en'],
                ],
            ],
        ];

        if ($hero) {
            $payload['og_image'] = $base.$hero;
        }

        return $this->forPage($payload);
    }

    public function forConferences(): array
    {
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');
        $hero = \App\Support\ConferenceMedia::heroSrc();
        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');
        $url = $base.'/modules/chamadas-e-conferencias';

        $faqs = [
            [
                'question' => 'O que são as chamadas e conferências do SIGESC?',
                'answer' => 'É o módulo de videoconferência do SIGESC: as empresas criam reuniões internas ou com convidados externos, fazem chamadas diretas entre utilizadores, partilham ecrã e podem gravar a conferência — tudo dentro do software de gestão.',
            ],
            [
                'question' => 'O cliente precisa de conta SIGESC para entrar na conferência?',
                'answer' => 'Não. Pode criar um link de conferência e enviá-lo ao cliente; o convidado acede pelo link e entra na reunião sem ter conta no sistema.',
            ],
            [
                'question' => 'Posso fazer chamadas diretas entre colaboradores?',
                'answer' => 'Sim. Além das salas de conferência, há chamadas diretas de um utilizador para outro dentro da empresa.',
            ],
            [
                'question' => 'Dá para partilhar e gravar o ecrã?',
                'answer' => 'Sim. Durante a conferência pode partilhar o ecrã com os participantes e gravar a sessão para arquivo, formação ou acompanhamento comercial.',
            ],
            [
                'question' => 'As conferências fazem parte do mesmo SIGESC da faturação AGT?',
                'answer' => "Sim. O módulo está no SIGESC, software de faturação eletrónica certificado pela AGT (n.º {$agt}), junto de CRM, PDV e gestão da PME.",
            ],
        ];

        $payload = [
            'title' => 'Chamadas e Conferências SIGESC | Videoconferência para PME em Angola',
            'description' => 'Videoconferência no SIGESC: reuniões internas, link para clientes sem conta, chamadas diretas, partilha de ecrã e gravação. Reúna a equipa ou o cliente dentro do software de gestão em Angola.',
            'path' => '/modules/chamadas-e-conferencias',
            'keywords' => implode(', ', [
                'videoconferência Angola',
                'software reunião online Angola',
                'conferência de vídeo PME',
                'chamada de vídeo empresa Angola',
                'reunião online com cliente',
                'link de conferência',
                'partilha de ecrã reunião',
                'gravação de videoconferência',
                'software chamadas empresariais Angola',
                'reunião interna online',
                'SIGESC conferências',
                'videoconferência Luanda',
                'meeting online PME Angola',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'SoftwareApplication',
                    'name' => 'SIGESC Chamadas e Conferências',
                    'applicationCategory' => 'BusinessApplication',
                    'operatingSystem' => 'Web, Windows',
                    'description' => 'Módulo de chamadas e videoconferência do SIGESC: reuniões internas e com convidados, chamadas diretas, partilha e gravação de ecrã para PME em Angola.',
                    'url' => $url,
                    'image' => $hero ? $base.$hero : config('sigesc.logo_url'),
                    'offers' => [
                        '@type' => 'Offer',
                        'url' => $base.'/prices',
                        'priceCurrency' => 'AOA',
                        'availability' => 'https://schema.org/InStock',
                        'areaServed' => [
                            '@type' => 'Country',
                            'name' => 'Angola',
                        ],
                    ],
                    'featureList' => [
                        'Conferências internas e com convidados',
                        'Link de acesso sem conta SIGESC',
                        'Chamadas diretas entre utilizadores',
                        'Partilha de ecrã',
                        'Gravação de ecrã na conferência',
                    ],
                ],
            ],
        ];

        if ($hero) {
            $payload['og_image'] = $base.$hero;
        }

        return $this->forPage($payload);
    }

    public function forCrm(): array
    {
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');
        $hero = \App\Support\CrmScreenshots::heroSrc();
        $url = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/').'/modules/crm';

        $faqs = [
            [
                'question' => 'O que é o CRM do SIGESC?',
                'answer' => 'É o módulo de gestão comercial do SIGESC para PME em Angola: pipeline de vendas, contactos, atividades, WhatsApp, email e relatórios — no mesmo sistema da faturação eletrónica AGT.',
            ],
            [
                'question' => 'O CRM SIGESC integra WhatsApp e email?',
                'answer' => 'Sim. Pode acompanhar conversas com clientes via WhatsApp e email ligadas ao contacto e ao negócio no funil.',
            ],
            [
                'question' => 'O CRM está ligado à faturação AGT?',
                'answer' => "Sim. O CRM faz parte do SIGESC, software de faturação eletrónica certificado pela AGT (n.º {$agt}), com PDV, stock e finanças na mesma plataforma.",
            ],
            [
                'question' => 'Para quem é o módulo CRM?',
                'answer' => 'Para equipas comerciais, lojas, prestadores de serviços e PME em Luanda e noutras províncias que precisam de organizar leads, follow-ups e fechos de venda.',
            ],
            [
                'question' => 'Como experimentar o CRM SIGESC?',
                'answer' => 'Peça demonstração em sisgesc.net/contact ou inicie o trial em admin.sisgesc.net/getting-started.',
            ],
        ];

        $payload = [
            'title' => 'CRM SIGESC | Pipeline, WhatsApp e Gestão de Clientes em Angola',
            'description' => "CRM comercial do SIGESC para PME em Angola: pipeline de vendas, contactos, atividades, WhatsApp, email e relatórios. Integrado à faturação eletrónica AGT ({$agt}), PDV e gestão da empresa.",
            'path' => '/modules/crm',
            'keywords' => implode(', ', [
                'CRM Angola',
                'software CRM Angola',
                'CRM SIGESC',
                'gestão de clientes Angola',
                'pipeline de vendas Angola',
                'CRM WhatsApp Angola',
                'funil de vendas PME',
                'CRM Luanda',
                'software comercial Angola',
                'gestão de leads Angola',
                'CRM faturação AGT',
                'sistema CRM PME Angola',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'SoftwareApplication',
                    'name' => 'SIGESC CRM',
                    'applicationCategory' => 'BusinessApplication',
                    'operatingSystem' => 'Web, Windows',
                    'description' => 'Módulo CRM do SIGESC: pipeline, contactos, WhatsApp, email e relatórios para PME em Angola.',
                    'url' => $url,
                    'image' => $hero ? (rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/').$hero) : config('sigesc.logo_url'),
                    'offers' => [
                        '@type' => 'Offer',
                        'url' => rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/').'/prices',
                        'priceCurrency' => 'AOA',
                        'availability' => 'https://schema.org/InStock',
                        'areaServed' => [
                            '@type' => 'Country',
                            'name' => 'Angola',
                        ],
                    ],
                    'featureList' => [
                        'Pipeline de vendas',
                        'Gestão de contactos e leads',
                        'Atividades e follow-ups',
                        'WhatsApp e email integrados',
                        'Relatórios comerciais',
                        'Integração com faturação AGT',
                    ],
                ],
            ],
        ];

        if ($hero) {
            $payload['og_image'] = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/').$hero;
        }

        return $this->forPage($payload);
    }

    public function forPrices(): array
    {
        $price = config('geo.partnership.price_formatted', '40.000 Kz');
        $commission = (int) config('geo.partnership.freelancer.commission_percent', 30);

        return $this->forPage([
            'title' => 'Preços SIGESC | Planos para PME em Angola',
            'description' => "Planos e preços do software de gestão SIGESC para empresas em Angola. Veja também a parceria {$price}/mês com licenças ilimitadas e Freelancer com {$commission}% de comissão.",
            'path' => '/prices',
            'keywords' => 'preços SIGESC, planos ERP Angola, software gestão preço, parceria 40000 Kz, freelancer comissão SIGESC',
            'faq' => [
                [
                    'question' => 'Onde ver o preço da parceria?',
                    'answer' => "A parceria Parceiro custa {$price}/mês com licenças ilimitadas. Freelancers ganham {$commission}% de comissão. Detalhes em sisgesc.net/parceria.",
                ],
                [
                    'question' => 'Os planos cloud estão nesta página?',
                    'answer' => 'Sim. Os planos cloud SIGESC são listados em /prices. Para trial use admin.sisgesc.net/getting-started.',
                ],
            ],
        ]);
    }

    public function forPartnership(): array
    {
        $url = $this->siteUrl('/parceria');
        $cfg = config('sigesc.partnership', []);
        $price = (int) ($cfg['monthly_price'] ?? 40000);
        $priceLabel = number_format($price, 0, ',', '.').' '.($cfg['currency_label'] ?? 'Kz');
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');
        $commission = (int) data_get($cfg, 'freelancer.commission_percent', 30);

        $faqs = [
            [
                'question' => 'Quanto custa a parceria SIGESC?',
                'answer' => "O plano Parceiro custa {$priceLabel} por mês, com licenças ilimitadas. Freelancers que indicam clientes ganham {$commission}% de comissão.",
            ],
            [
                'question' => 'As licenças são ilimitadas?',
                'answer' => 'Sim. No plano Parceiro as licenças cloud e offline são ilimitadas.',
            ],
            [
                'question' => 'O que é a parceria Freelancer?',
                'answer' => "Freelancers indicam o SIGESC a clientes e ganham {$commission}% de comissão sobre as vendas fechadas. Não há mensalidade — só comissão.",
            ],
            [
                'question' => 'O que um parceiro SIGESC pode oferecer aos clientes?',
                'answer' => 'Pode apresentar, implementar e acompanhar o software de gestão comercial SIGESC: faturação eletrónica certificada AGT ('.$agt.'), PDV, stock, finanças, RH e módulos relacionados para empresas angolanas.',
            ],
            [
                'question' => 'Como me candidatar a parceiro ou freelancer SIGESC?',
                'answer' => 'Aceda a sisgesc.net/parceria, escolha Parceiro ou Freelancer e envie o pedido por contacto ou registo de conta.',
            ],
            [
                'question' => 'A parceria cobre Luanda e outras províncias?',
                'answer' => 'Sim. O programa de parceria SIGESC está aberto a consultores, contabilistas, freelancers e revendedores em Luanda e no resto de Angola.',
            ],
        ];

        return $this->forPage([
            'title' => 'Parceria SIGESC | '.$priceLabel.'/mês · Freelancer '.$commission.'%',
            'description' => "Parceiro SIGESC: {$priceLabel}/mês com licenças ilimitadas. Freelancer: indique clientes e ganhe {$commission}% de comissão. Software certificado AGT ({$agt}) em Angola.",
            'path' => '/parceria',
            'keywords' => implode(', ', [
                'parceria SIGESC',
                'parceiro SIGESC Angola',
                'freelancer SIGESC',
                'comissão indicação software Angola',
                'revenda software gestão Angola',
                'licença ilimitada SIGESC',
                'software gestão offline Angola',
                'programa de parceiros ERP Angola',
                'revendedor faturação eletrónica AGT',
                'parceiro PDV Angola',
                'licença SIGESC mensal 40000',
                'implementador SIGESC Luanda',
                'distribuidor ERP Angola',
                'SIGESC versão offline',
                'parceria software PME Angola',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'Product',
                    'name' => 'Programa de Parceria SIGESC — Parceiro',
                    'description' => "Parceria mensal com o sistema SIGESC para revenda e implantação em Angola, com licenças ilimitadas. Certificação AGT {$agt}.",
                    'brand' => [
                        '@type' => 'Brand',
                        'name' => 'SIGESC',
                    ],
                    'category' => 'Business partnership / software licensing',
                    'areaServed' => [
                        '@type' => 'Country',
                        'name' => 'Angola',
                    ],
                    'offers' => [
                        '@type' => 'Offer',
                        'url' => $url,
                        'price' => (string) $price,
                        'priceCurrency' => $cfg['currency'] ?? 'AOA',
                        'availability' => 'https://schema.org/InStock',
                        'priceValidUntil' => now()->addYear()->format('Y-m-d'),
                        'eligibleRegion' => 'AO',
                        'description' => 'Mensalidade de parceria com licenças ilimitadas',
                        'priceSpecification' => [
                            '@type' => 'UnitPriceSpecification',
                            'price' => (string) $price,
                            'priceCurrency' => $cfg['currency'] ?? 'AOA',
                            'billingDuration' => $cfg['billing_period'] ?? 'P1M',
                            'unitText' => 'MONTH',
                        ],
                    ],
                ],
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'Offer',
                    'name' => 'Parceria Freelancer SIGESC',
                    'description' => "Indique o SIGESC a clientes e ganhe {$commission}% de comissão sobre vendas fechadas.",
                    'url' => $url,
                    'availability' => 'https://schema.org/InStock',
                    'eligibleRegion' => 'AO',
                    'category' => 'Affiliate / referral partnership',
                ],
            ],
        ]);
    }

    public function forProducts(): array
    {
        $agt = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');
        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');
        $definitions = (array) config('sigesc_products.products', []);

        $faqs = [
            [
                'question' => 'Que produtos compõem o ecossistema SIGESC em Angola?',
                'answer' => 'O ecossistema SIGESC inclui 8 soluções integradas: SIGESC Comercial (ERP certificado AGT '.$agt.'), SIGESC Hospitalar & Clínica, SIGESC Odonto, SIGESC Escolar, SIGESC Hotelaria, SIGESC Pagamento Inteligente (OCR antifraude), SIGESC para Developers (API Fiscal AGT) e SIGESC HUB (multiempresa e contabilidade PGC).',
            ],
            [
                'question' => 'Os produtos sectoriais (Clínica, Escolar e Hotelaria) emitem faturas certificadas pela AGT?',
                'answer' => 'Sim. Todos os produtos do ecossistema comunicam com o motor central certificado pela AGT (FE/323/AGT/2026), garantindo conformidade fiscal em Kwanzas (AOA).',
            ],
            [
                'question' => 'O que é o SIGESC Pagamento Inteligente?',
                'answer' => 'É o motor de extração OCR e verificação antifraude de comprovativos bancários angolanos (BAI, BFA, Atlântico, BIC e Multicaixa Express), validando IBAN, montante, referência e duplicação.',
            ],
            [
                'question' => 'Existe API para integrar faturação eletrónica AGT noutros softwares?',
                'answer' => 'Sim. O SIGESC para Developers disponibiliza uma API REST moderna com ambiente Sandbox gratuito, chaves API, gestão multi-comerciante e webhooks.',
            ],
        ];

        $listElements = [];
        $pos = 1;
        foreach ($definitions as $slug => $def) {
            $listElements[] = [
                '@type' => 'ListItem',
                'position' => $pos++,
                'name' => $def['name'] ?? $slug,
                'url' => $base.'/produtos/'.$slug,
            ];
        }

        return $this->forPage([
            'title' => 'Produtos SIGESC | ERP Comercial, Hospitalar, Odonto, Escolar, Hotelaria, Pagamentos, API & HUB',
            'description' => "Conheça os 8 produtos do ecossistema SIGESC em Angola: ERP Comercial (AGT {$agt}), Hospitalar & Clínica, Odonto, Escolar, Hotelaria PMS, Pagamento Inteligente OCR, API para Developers e HUB Contabilidade.",
            'path' => '/produtos',
            'og_image' => $base.\App\Support\ComercialMedia::heroSrc(),
            'keywords' => implode(', ', [
                'produtos SIGESC',
                'ecossistema SIGESC Angola',
                'SIGESC Comercial',
                'SIGESC Hospitalar',
                'SIGESC Odonto',
                'SIGESC Escolar',
                'SIGESC Hotelaria',
                'SIGESC Pagamento Inteligente',
                'SIGESC para Developers',
                'SIGESC HUB',
                'software gestão Angola',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'ItemList',
                    'name' => 'Ecossistema de Produtos SIGESC',
                    'numberOfItems' => count($listElements),
                    'itemListElement' => $listElements,
                ],
            ],
        ]);
    }

    public function forEcosystemProduct(string $slug, ?string $canonicalPath = null): array
    {
        $def = config("sigesc_products.products.{$slug}");
        abort_if(! is_array($def), 404);

        $base = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');
        $path = $canonicalPath ?: '/produtos/'.$slug;
        $url = $base.$path;
        $productUrl = (string) config($def['url_config_key'] ?? '', $def['default_url'] ?? $url);
        $mediaClass = $def['media_class'] ?? null;
        $hero = (is_string($mediaClass) && class_exists($mediaClass) && method_exists($mediaClass, 'heroSrc'))
            ? $mediaClass::heroSrc()
            : null;
        $allShots = (is_string($mediaClass) && class_exists($mediaClass) && method_exists($mediaClass, 'all'))
            ? $mediaClass::all()
            : [];
        $seoMeta = $def['seo'] ?? [];
        $faqs = $def['faqs'] ?? [];

        $imageUrl = $hero ? $base.$hero : config('sigesc.social_og_image', $base.\App\Support\ComercialMedia::heroSrc());
        $screenshotLd = collect($allShots)
            ->filter(fn ($s) => ! empty($s['src']))
            ->values()
            ->map(fn (array $s, int $idx) => [
                '@type' => 'ImageObject',
                'contentUrl' => $base.'/'.ltrim((string) $s['src'], '/'),
                'url' => $base.'/'.ltrim((string) $s['src'], '/'),
                'name' => ($def['name'] ?? 'SIGESC').' — '.($s['title'] ?? ''),
                'caption' => $s['alt'] ?? ($s['summary'] ?? ''),
                'description' => $s['summary'] ?? ($def['description'] ?? ''),
                'width' => 1440,
                'height' => 900,
                'inLanguage' => 'pt-AO',
                'representativeOfPage' => $idx === 0,
            ])
            ->all();

        $offerLd = $slug === 'comercial'
            ? [
                '@type' => 'AggregateOffer',
                'url' => $base.'/prices',
                'priceCurrency' => 'AOA',
                'lowPrice' => '15000',
                'highPrice' => '28500',
                'offerCount' => 3,
                'availability' => 'https://schema.org/InStock',
                'areaServed' => [
                    '@type' => 'Country',
                    'name' => 'Angola',
                ],
            ]
            : [
                '@type' => 'Offer',
                'url' => $url,
                'price' => '0',
                'priceCurrency' => 'AOA',
                'description' => 'Demonstração e avaliação comercial em Angola',
                'availability' => 'https://schema.org/InStock',
                'areaServed' => [
                    '@type' => 'Country',
                    'name' => 'Angola',
                ],
            ];

        $payload = [
            'title' => $seoMeta['title'] ?? (($def['name'] ?? 'SIGESC').' | Ecossistema SIGESC Angola'),
            'description' => $seoMeta['description'] ?? ($def['description'] ?? ''),
            'path' => $path,
            'keywords' => $seoMeta['keywords'] ?? null,
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'SoftwareApplication',
                    'name' => $def['name'],
                    'applicationCategory' => $seoMeta['schema_category'] ?? 'BusinessApplication',
                    'applicationSubCategory' => $seoMeta['schema_subcategory'] ?? 'Enterprise Software',
                    'operatingSystem' => 'Web',
                    'inLanguage' => 'pt-AO',
                    'description' => $def['description'] ?? '',
                    'url' => $url,
                    'sameAs' => array_values(array_unique(array_filter([$productUrl]))),
                    'image' => $imageUrl,
                    'screenshot' => $screenshotLd !== [] ? $screenshotLd : [$imageUrl],
                    'offers' => $offerLd,
                    'featureList' => array_slice((array) ($def['highlights'] ?? []), 0, 8),
                ],
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'Product',
                    'name' => $def['name'],
                    'description' => $def['description'] ?? '',
                    'image' => $imageUrl,
                    'url' => $url,
                    'sku' => 'SIGESC-'.strtoupper(str_replace('-', '_', $slug)),
                    'brand' => [
                        '@type' => 'Brand',
                        'name' => 'SIGESC',
                    ],
                    'offers' => $offerLd,
                ],
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'BreadcrumbList',
                    'itemListElement' => [
                        [
                            '@type' => 'ListItem',
                            'position' => 1,
                            'name' => 'Início',
                            'item' => $base,
                        ],
                        [
                            '@type' => 'ListItem',
                            'position' => 2,
                            'name' => 'Produtos',
                            'item' => $base.'/produtos',
                        ],
                        [
                            '@type' => 'ListItem',
                            'position' => 3,
                            'name' => $def['name'],
                            'item' => $url,
                        ],
                    ],
                ],
            ],
        ];

        $payload['og_image'] = $imageUrl;

        return $this->forPage($payload);
    }

    public function forHospitalar(): array
    {
        return $this->forEcosystemProduct('hospitalar');
    }

    public function forHub(): array
    {
        return $this->forEcosystemProduct('hub');
    }

    public function forContact(): array
    {
        return $this->forPage([
            'title' => 'Contacto | SIGESC Angola',
            'description' => 'Fale com a equipa SIGESC. Suporte comercial, técnico e candidaturas ao programa de parceria (40.000 Kz/mês com licenças ilimitadas, ou Freelancer com 30% de comissão) para empresas em Angola.',
            'path' => '/contact',
            'keywords' => 'contacto SIGESC, suporte, parceria SIGESC, Angola',
        ]);
    }

    /**
     * @param  array<int, array<string, mixed>>  $jobs
     */
    public function forCareers(array $jobs = []): array
    {
        $base = $this->siteUrl();
        $url = $this->siteUrl('/carreiras');
        $count = count($jobs);
        $titles = collect($jobs)->pluck('title')->filter()->take(5)->implode(', ');
        $lead = $count > 0
            ? "{$count} vaga(s) aberta(s)".($titles !== '' ? ": {$titles}." : '.')
            : 'Consulte as oportunidades na equipa SIGESC em Angola.';

        $faqs = config('careers.faqs', []);
        $keywords = array_values(array_unique(array_filter(array_merge(
            config('careers.seo_keywords', []),
            [
                'SIGESC',
                config('geo.certification.number', 'FE/323/AGT/2026'),
                'emprego Luanda',
                'vagas TI Angola',
            ]
        ))));

        $itemListElements = [];
        foreach (array_values($jobs) as $i => $job) {
            $itemListElements[] = [
                '@type' => 'ListItem',
                'position' => $i + 1,
                'url' => $this->siteUrl('/carreiras/'.$job['slug']),
                'name' => $job['title'],
            ];
        }

        $extra = [
            [
                '@context' => 'https://schema.org',
                '@type' => 'CollectionPage',
                'name' => 'Carreiras SIGESC — Vagas de emprego em Angola',
                'description' => (string) config('careers.seo_description'),
                'url' => $url,
                'inLanguage' => 'pt-AO',
                'isPartOf' => [
                    '@type' => 'WebSite',
                    'name' => 'SIGESC',
                    'url' => $base,
                ],
                'about' => [
                    '@type' => 'Organization',
                    'name' => 'SIGESC',
                    'url' => $base,
                ],
            ],
            [
                '@context' => 'https://schema.org',
                '@type' => 'BreadcrumbList',
                'itemListElement' => [
                    [
                        '@type' => 'ListItem',
                        'position' => 1,
                        'name' => 'Início',
                        'item' => $base.'/',
                    ],
                    [
                        '@type' => 'ListItem',
                        'position' => 2,
                        'name' => 'Carreiras',
                        'item' => $url,
                    ],
                ],
            ],
        ];

        if ($itemListElements !== []) {
            $extra[] = [
                '@context' => 'https://schema.org',
                '@type' => 'ItemList',
                'name' => 'Vagas abertas SIGESC',
                'itemListOrder' => 'https://schema.org/ItemListOrderDescending',
                'numberOfItems' => count($itemListElements),
                'itemListElement' => $itemListElements,
            ];
        }

        return $this->forPage([
            'title' => (string) config('careers.seo_title', 'Carreiras SIGESC | Vagas em Angola'),
            'description' => (string) config('careers.seo_description', "Trabalhe no SIGESC. {$lead}"),
            'path' => '/carreiras',
            'keywords' => implode(', ', $keywords),
            'faq' => $faqs,
            'extra_json_ld' => $extra,
        ]);
    }

    public function forCareerJob(\App\Models\Careers\JobListing $job): array
    {
        $base = $this->siteUrl();
        $url = $this->siteUrl('/carreiras/'.$job->slug);
        $indexUrl = $this->siteUrl('/carreiras');
        $description = $job->summary
            ?: str($job->description)->limit(155)->toString();

        $keywords = array_values(array_unique(array_filter(array_merge(
            [
                $job->title,
                'vaga '.$job->title,
                $job->department,
                $job->location,
                $job->employmentTypeLabel(),
                $job->workModeLabel(),
                'carreiras SIGESC',
                'emprego Angola',
                'vagas emprego Luanda',
                'emprego software Angola',
            ],
            array_slice(config('careers.seo_keywords', []), 0, 12)
        ))));

        return $this->forPage([
            'title' => $job->title.' | Carreiras SIGESC — Emprego em Angola',
            'description' => $description,
            'path' => '/carreiras/'.$job->slug,
            'og_type' => 'article',
            'keywords' => implode(', ', $keywords),
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'BreadcrumbList',
                    'itemListElement' => [
                        [
                            '@type' => 'ListItem',
                            'position' => 1,
                            'name' => 'Início',
                            'item' => $base.'/',
                        ],
                        [
                            '@type' => 'ListItem',
                            'position' => 2,
                            'name' => 'Carreiras',
                            'item' => $indexUrl,
                        ],
                        [
                            '@type' => 'ListItem',
                            'position' => 3,
                            'name' => $job->title,
                            'item' => $url,
                        ],
                    ],
                ],
                array_filter([
                    '@context' => 'https://schema.org',
                    '@type' => 'JobPosting',
                    'title' => $job->title,
                    'description' => strip_tags($job->description),
                    'identifier' => [
                        '@type' => 'PropertyValue',
                        'name' => 'SIGESC',
                        'value' => $job->slug,
                    ],
                    'datePosted' => optional($job->published_at)?->toIso8601String()
                        ?: optional($job->created_at)?->toIso8601String(),
                    'validThrough' => optional($job->closed_at)?->toIso8601String(),
                    'employmentType' => match ($job->employment_type) {
                        'full_time' => 'FULL_TIME',
                        'part_time' => 'PART_TIME',
                        'contract' => 'CONTRACTOR',
                        'internship' => 'INTERN',
                        'freelance' => 'OTHER',
                        default => 'FULL_TIME',
                    },
                    'hiringOrganization' => [
                        '@type' => 'Organization',
                        'name' => 'SIGESC',
                        'sameAs' => $base,
                        'logo' => config('sigesc.logo_url'),
                    ],
                    'jobLocation' => [
                        '@type' => 'Place',
                        'address' => [
                            '@type' => 'PostalAddress',
                            'addressLocality' => $job->location ?: 'Luanda',
                            'addressRegion' => 'Luanda',
                            'addressCountry' => 'AO',
                        ],
                    ],
                    'applicantLocationRequirements' => [
                        '@type' => 'Country',
                        'name' => 'Angola',
                    ],
                    'jobLocationType' => $job->work_mode === 'remote' ? 'TELECOMMUTE' : null,
                    'directApply' => true,
                    'url' => $url,
                    'industry' => 'Software / Faturação eletrónica / Gestão comercial',
                    'occupationalCategory' => $job->department ?: 'Technology',
                ], fn ($v) => $v !== null),
            ],
        ]);
    }

    public function forAskExpert(): array
    {
        $url = $this->siteUrl('/pergunte-ao-especialista');
        $faqs = [
            [
                'question' => 'O que é o Pergunte ao Especialista do SIGESC?',
                'answer' => 'É um serviço gratuito de dúvidas empresariais e fiscais em Angola: pergunta sobre AGT, IVA, IRT, Imposto Industrial, faturação eletrónica, PDV, stock ou abertura de empresa e recebe uma resposta com base em pesquisa de fontes.',
            ],
            [
                'question' => 'Posso tirar dúvidas sobre impostos e AGT em Angola?',
                'answer' => 'Sim. As perguntas mais comuns são sobre taxas de IVA, tabela de IRT 2026, retenção na fonte, Imposto Industrial, faturação eletrónica AGT e obrigações fiscais de PME em Luanda e no resto do país.',
            ],
            [
                'question' => 'A resposta substitui um contabilista ou a AGT?',
                'answer' => 'Não. É apoio informativo com pesquisa. Confirme sempre a legislação vigente na AGT, no Quiosque do Contribuinte ou com um profissional certificado.',
            ],
            [
                'question' => 'Que temas de gestão comercial posso perguntar?',
                'answer' => 'Pode perguntar sobre software de gestão, PDV, controlo de stock, preços, fluxo de caixa, loja virtual, dropshipping e boas práticas para PME em Angola.',
            ],
        ];

        return $this->forPage([
            'title' => 'Pergunte ao Especialista Angola | Dúvidas Fiscais AGT, IVA e Gestão',
            'description' => 'Tire dúvidas fiscais e de gestão em Angola: AGT, IVA, IRT 2026, Imposto Industrial, faturação eletrónica, PDV e abertura de empresa. Consultoria online gratuita com pesquisa de fontes — SIGESC.',
            'path' => '/pergunte-ao-especialista',
            'keywords' => implode(', ', [
                'pergunte ao especialista Angola',
                'dúvidas fiscais Angola',
                'consultoria fiscal online Angola',
                'perguntas AGT',
                'tirar dúvidas IVA Angola',
                'especialista impostos Angola',
                'consultoria empresarial Angola',
                'dúvidas IRT 2026',
                'faturação eletrónica AGT ajuda',
                'contabilidade PME Angola',
                'abrir empresa Angola dúvidas',
                'especialista gestão comercial Luanda',
                'perguntas sobre Imposto Industrial',
                'ajuda fiscal gratuita Angola',
                'SIGESC especialista',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'Service',
                    'name' => 'Pergunte ao Especialista SIGESC',
                    'serviceType' => 'Consultoria informativa fiscal e de gestão empresarial',
                    'provider' => [
                        '@type' => 'Organization',
                        'name' => 'SIGESC',
                        'url' => rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/'),
                    ],
                    'areaServed' => [
                        '@type' => 'Country',
                        'name' => 'Angola',
                    ],
                    'availableChannel' => [
                        '@type' => 'ServiceChannel',
                        'serviceUrl' => $url,
                        'availableLanguage' => 'pt-AO',
                    ],
                    'description' => 'Serviço gratuito para tirar dúvidas sobre AGT, impostos e gestão comercial em Angola.',
                    'url' => $url,
                ],
            ],
        ]);
    }

    public function forCalculators(): array
    {
        $url = $this->siteUrl('/calculadoras');
        $faqs = [
            [
                'question' => 'Existe calculadora de IVA gratuita para Angola?',
                'answer' => 'Sim. No SIGESC pode calcular IVA a acrescentar ou a extrair do preço com as taxas do Código do IVA angolano (taxa geral e regimes especiais configurados).',
            ],
            [
                'question' => 'Como calcular o IRT sobre salários em Angola em 2026?',
                'answer' => 'Use a calculadora de IRT Grupo A com a tabela da Lei n.º 14/25 (OGE 2026): isenção até 150.000 Kz e escalões progressivos de retenção na fonte.',
            ],
            [
                'question' => 'Posso simular Imposto Industrial e retenção na fonte?',
                'answer' => 'Sim. Há simuladores de Imposto Industrial por sector, retenção na fonte sobre serviços (6,5%) e contribuição especial sobre operações cambiais.',
            ],
            [
                'question' => 'Estas calculadoras substituem o simulador oficial da AGT?',
                'answer' => 'Não. São ferramentas de apoio com base na legislação configurada. Para declarações oficiais use o Quiosque do Contribuinte / simuladores AGT.',
            ],
        ];

        return $this->forPage([
            'title' => 'Calculadora IVA e IRT Angola 2026 | Impostos AGT Gratuitos',
            'description' => 'Calculadoras fiscais gratuitas para Angola: IVA, IRT 2026 (Lei n.º 14/25), Imposto Industrial, retenção na fonte 6,5% e contribuição cambial. Simule impostos AGT online — PME e contabilistas.',
            'path' => '/calculadoras',
            'keywords' => implode(', ', [
                'calculadora IVA Angola',
                'calculadora IRT Angola 2026',
                'calcular IVA AGT',
                'simulador impostos Angola',
                'calculadora Imposto Industrial Angola',
                'retenção na fonte 6.5% Angola',
                'tabela IRT 2026',
                'calcular salário líquido Angola',
                'imposto sobre o valor acrescentado Angola',
                'ferramentas fiscais gratuitas Angola',
                'simulador IRT online',
                'calculadora salarial Angola',
                'contribuição cambial OGE 2026',
                'calculadoras AGT',
                'SIGESC calculadoras fiscais',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'WebApplication',
                    'name' => 'Calculadoras Fiscais SIGESC Angola',
                    'applicationCategory' => 'BusinessApplication',
                    'operatingSystem' => 'Web',
                    'offers' => [
                        '@type' => 'Offer',
                        'price' => '0',
                        'priceCurrency' => 'AOA',
                    ],
                    'url' => $url,
                    'inLanguage' => 'pt-AO',
                    'description' => 'Simuladores online de IVA, IRT, Imposto Industrial e retenção na fonte para empresas em Angola.',
                    'provider' => [
                        '@type' => 'Organization',
                        'name' => 'SIGESC',
                    ],
                ],
            ],
        ]);
    }

    public function forBarcodeQrGenerator(): array
    {
        $url = $this->siteUrl('/gerador-de-codigo-barras');
        $faqs = [
            [
                'question' => 'Como criar um QR Code grátis online?',
                'answer' => 'Abra o gerador SIGESC, escolha QR Code, seleccione o tipo de conteúdo (URL, texto, Wi‑Fi, contacto…), personalize cores e logotipo e descarregue em PNG ou SVG. Não precisa de conta.',
            ],
            [
                'question' => 'Posso colocar o logotipo no centro do QR Code?',
                'answer' => 'Sim. Carregue uma imagem (PNG/JPG/SVG) e o gerador coloca-a no centro com fundo branco. Use correção de erro Q ou H para o código continuar legível.',
            ],
            [
                'question' => 'Que códigos de barras posso gerar?',
                'answer' => 'CODE128, CODE39, EAN-13, EAN-8, UPC-A, ITF-14, MSI e Pharmacode — úteis para produtos, inventário e logística.',
            ],
            [
                'question' => 'Os códigos ficam guardados no site?',
                'answer' => 'Não. Nada é armazenado nos servidores. O conteúdo e o logotipo existem só no seu navegador até descarregar ou fechar a página.',
            ],
        ];

        return $this->forPage([
            'title' => 'Gerador de Código de Barras e QR Code Grátis | Com Logotipo',
            'description' => 'Crie QR Code e código de barras online grátis: URL, texto, Wi‑Fi, email, telefone, vCard. Coloque logotipo no centro, escolha cores e descarregue PNG/SVG. Sem conta — nada é guardado no servidor.',
            'path' => '/gerador-de-codigo-barras',
            'keywords' => implode(', ', [
                'gerador de código de barras grátis',
                'gerador qr code online',
                'criar qr code com logo',
                'gerar código de barras online',
                'qr code grátis',
                'criar código de barras EAN',
                'gerador qr code com imagem',
                'código de barras CODE128',
                'qr code wifi grátis',
                'gerar barcode online',
                'qr code para empresa',
                'gerador código de barras Angola',
                'criar qr code URL',
                'download qr code png',
                'SIGESC gerador qr code',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'WebApplication',
                    'name' => 'Gerador de Código de Barras e QR Code SIGESC',
                    'applicationCategory' => 'BusinessApplication',
                    'operatingSystem' => 'Web',
                    'offers' => [
                        '@type' => 'Offer',
                        'price' => '0',
                        'priceCurrency' => 'AOA',
                    ],
                    'url' => $url,
                    'inLanguage' => 'pt-AO',
                    'description' => 'Gere QR Codes e códigos de barras online grátis, com logotipo no centro, sem criar conta e sem guardar dados no servidor.',
                    'provider' => [
                        '@type' => 'Organization',
                        'name' => 'SIGESC',
                    ],
                ],
            ],
        ]);
    }

    public function forInvoiceGenerator(): array
    {
        $url = $this->siteUrl('/gerador-de-fatura');
        $faqs = [
            [
                'question' => 'Como criar uma fatura online grátis em Angola?',
                'answer' => 'Use o gerador gratuito SIGESC: preencha emitente e cliente, adicione artigos com preço e quantidade, escolha o IVA (14%, 7%, 5% ou isento) e imprima ou guarde em PDF. Não precisa de criar conta.',
            ],
            [
                'question' => 'As facturas ficam guardadas no site?',
                'answer' => 'Não. Nada é armazenado nos servidores. Os dados existem só no seu navegador. Se fechar a página sem imprimir/guardar PDF, perde o conteúdo.',
            ],
            [
                'question' => 'Posso calcular IVA e retenção na fonte?',
                'answer' => 'Sim. Por linha pode aplicar IVA geral 14%, taxas reduzidas ou personalizada, descontos e retenção na fonte 6,5% sobre o total.',
            ],
            [
                'question' => 'Isto substitui a faturação eletrónica AGT?',
                'answer' => 'Não. É uma ferramenta gratuita de apoio para rascunhos e documentos internos. Para documentos fiscais oficiais use software certificado (ex.: SIGESC).',
            ],
        ];

        return $this->forPage([
            'title' => 'Criar Fatura Online Grátis Angola | Gerador de Factura com IVA',
            'description' => 'Crie facturas online grátis sem conta: artigos, preços, quantidades, IVA 14%/7%/5%, descontos e retenção. Nada é guardado no servidor — imprima ou PDF. Gerador de fatura Angola para PME.',
            'path' => '/gerador-de-fatura',
            'keywords' => implode(', ', [
                'criar fatura online grátis',
                'gerador de fatura Angola',
                'fazer factura online',
                'emitir fatura gratuita',
                'criar factura com IVA',
                'gerador factura recibo',
                'fatura online sem registo',
                'calcular fatura IVA 14%',
                'modelo fatura editável online',
                'fazer fatura PME Angola',
                'gerador de factura Luanda',
                'criar proforma online',
                'recibo online grátis',
                'faturação gratuita Angola',
                'SIGESC gerador de fatura',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [
                [
                    '@context' => 'https://schema.org',
                    '@type' => 'WebApplication',
                    'name' => 'Gerador de Fatura Gratuito SIGESC',
                    'applicationCategory' => 'BusinessApplication',
                    'operatingSystem' => 'Web',
                    'offers' => [
                        '@type' => 'Offer',
                        'price' => '0',
                        'priceCurrency' => 'AOA',
                    ],
                    'url' => $url,
                    'inLanguage' => 'pt-AO',
                    'description' => 'Crie facturas online grátis em Angola com IVA, sem criar conta e sem guardar dados no servidor.',
                    'provider' => [
                        '@type' => 'Organization',
                        'name' => 'SIGESC',
                    ],
                ],
            ],
        ]);
    }

    public function forInvoiceTemplates(): array
    {
        $url = $this->siteUrl('/modelos-de-fatura');
        $faqs = [
            [
                'question' => 'Onde descarregar modelos de fatura gratuitos em Angola?',
                'answer' => 'Na biblioteca SIGESC em /modelos-de-fatura encontra mais de 20 modelos de factura, factura-recibo, proforma, recibo e orçamento em HTML print-ready, gratuitos para PME.',
            ],
            [
                'question' => 'Os modelos servem para faturação eletrónica AGT?',
                'answer' => 'São modelos editáveis de apoio. Os layouts avançados incluem campos AGT (NIF, série, número, QR). Para emitir documentos fiscais válidos use software certificado como o SIGESC.',
            ],
            [
                'question' => 'Posso guardar os modelos em PDF?',
                'answer' => 'Sim. Abra o modelo, clique em Imprimir / PDF no navegador e guarde como PDF. Também pode descarregar o ficheiro HTML editável.',
            ],
            [
                'question' => 'Há modelos com IVA e retenção na fonte?',
                'answer' => 'Sim. Existem facturas com IVA 14%, taxa reduzida, retenção na fonte 6,5%, descontos e layouts para retalho, serviços, restauração e logística.',
            ],
        ];

        $itemList = [
            '@context' => 'https://schema.org',
            '@type' => 'CollectionPage',
            'name' => 'Modelos de fatura gratuitos Angola',
            'url' => $url,
            'description' => 'Biblioteca gratuita de modelos de factura e factura-recibo para empresas em Angola.',
            'isPartOf' => [
                '@type' => 'WebSite',
                'name' => 'SIGESC',
                'url' => rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/'),
            ],
            'mainEntity' => [
                '@type' => 'ItemList',
                'numberOfItems' => count(config('invoice_templates.templates', [])),
                'itemListElement' => collect(config('invoice_templates.templates', []))
                    ->values()
                    ->map(function (array $template, int $index) use ($url) {
                        return [
                            '@type' => 'ListItem',
                            'position' => $index + 1,
                            'url' => $url.'/'.$template['slug'],
                            'name' => $template['title'],
                        ];
                    })
                    ->all(),
            ],
        ];

        return $this->forPage([
            'title' => 'Modelos de Fatura Gratuitos Angola | Factura, Recibo e Proforma',
            'description' => 'Descarregue gratis +20 modelos de fatura para Angola: factura, factura-recibo, proforma, orçamento e nota de crédito. Layouts AGT, IVA 14% e design profissional para PME.',
            'path' => '/modelos-de-fatura',
            'keywords' => implode(', ', [
                'modelo de fatura gratuito Angola',
                'modelo de factura Angola',
                'factura recibo gratuito',
                'modelo factura AGT',
                'template fatura Kwanzas',
                'modelo proforma Angola',
                'baixar modelo de fatura',
                'factura eletrónica modelo',
                'recibo pagamento Angola',
                'orçamento modelo empresa',
                'nota de crédito modelo',
                'factura com IVA 14%',
                'modelo fatura PME Luanda',
                'documento fiscal modelo Angola',
                'faturação AGT templates',
                'SIGESC modelos de fatura',
            ]),
            'faq' => $faqs,
            'extra_json_ld' => [$itemList],
        ]);
    }

    public function forDownloads(): array
    {
        return $this->forPage([
            'title' => 'Downloads SIGESC | Instalar o software',
            'description' => 'Descarregue o SIGESC Admin e comece a gerir a sua empresa com PDV, stock e faturação.',
            'path' => '/downloads',
            'keywords' => 'download SIGESC, instalar ERP, software gestão Angola',
        ]);
    }

    public function forShop(?string $page = null): array
    {
        $path = $page ? '/shop/'.$page : '/shop';

        return $this->forPage([
            'title' => ($page ? Str::headline($page).' | ' : '').'Loja SIGESC',
            'description' => 'Loja SIGESC: livros, recursos e produtos para empresários e gestores em Angola.',
            'path' => $path,
            'keywords' => 'loja SIGESC, livros gestão, recursos empresariais Angola',
        ]);
    }

    public function forClients(string $page): array
    {
        return $this->forPage([
            'title' => 'Clientes SIGESC | '.Str::headline($page),
            'description' => 'Conheça empresas que usam o SIGESC e depoimentos de clientes em Angola.',
            'path' => '/clients/'.$page,
            'keywords' => 'clientes SIGESC, depoimentos, casos de sucesso',
        ]);
    }

    public function forResource(string $resource): array
    {
        $labels = [
            'help' => 'Ajuda',
            'faq' => 'Perguntas frequentes',
            'privacy' => 'Política de privacidade',
            'terms' => 'Termos de uso',
        ];
        $label = $labels[$resource] ?? Str::headline($resource);

        return $this->forPage([
            'title' => "{$label} | SIGESC",
            'description' => "{$label} do SIGESC — informação útil para utilizadores e empresas em Angola.",
            'path' => '/resources/'.$resource,
            'keywords' => "SIGESC {$label}, recursos, suporte",
        ]);
    }

    protected function absoluteUrl(?string $url): string
    {
        if (! $url) {
            return config('sigesc.logo_url');
        }

        if (Str::startsWith($url, ['http://', 'https://'])) {
            return $url;
        }

        return rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/').'/'.ltrim($url, '/');
    }

    /**
     * @param  array<int, array{question: string, answer: string}>  $faqs
     * @return array<string, mixed>
     */
    protected function faqPageJsonLd(array $faqs): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'FAQPage',
            'mainEntity' => collect($faqs)
                ->filter(fn ($faq) => filled($faq['question'] ?? null) && filled($faq['answer'] ?? null))
                ->map(fn (array $faq) => [
                    '@type' => 'Question',
                    'name' => $faq['question'],
                    'acceptedAnswer' => [
                        '@type' => 'Answer',
                        'text' => $faq['answer'],
                    ],
                ])
                ->values()
                ->all(),
        ];
    }
}
