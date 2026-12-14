<?php

namespace App\Http\Controllers\public;

use App\Http\Controllers\Controller;
use App\Services\Seo\PublicPageContent;
use App\Services\Seo\SeoBuilder;
use Illuminate\Http\Request;

class modules extends Controller
{
    public function __construct(
        protected SeoBuilder $seo,
        protected PublicPageContent $content
    ) {}

    public function page(Request $request)
    {
        return $this->renderPublicPage($request, 'modules/index', [
            'seo' => $this->seo->forSolutions(),
            'prerender' => $this->content->solutions(),
            'modules' => $this->content->modules(),
        ]);
    }

    public function index(Request $request, $module)
    {
        $resolved = $this->content->resolveModule((string) $module);
        abort_if($resolved === null, 404);

        $canonicalPath = '/modules/'.$resolved['slug'];
        if ('/'.ltrim($request->path(), '/') !== $canonicalPath) {
            $qs = $request->getQueryString();

            return redirect($canonicalPath.($qs ? '?'.$qs : ''), 301);
        }

        $payload = $this->content->moduleShowcasePayload($resolved['slug']);
        $slug = $payload['slug'];
        $allModules = $this->content->modules();

        $siblingModules = collect($allModules)
            ->reject(fn (array $m) => $m['slug'] === $slug)
            ->take(8)
            ->map(fn (array $m) => [
                'key' => $m['slug'],
                'slug' => $m['slug'],
                'name' => $m['name'],
                'sector' => $m['category'] ?? 'Módulo SIGESC',
                'tagline' => $m['description'],
                'description' => $m['description'],
                'href' => '/modules/'.$m['slug'],
                'image' => $m['image'] ?? \App\Support\ComercialMedia::heroSrc(),
                'badge' => $m['badge'] ?? 'SIGESC Comercial',
            ])
            ->values()
            ->all();

        return $this->renderPublicPage(
            $request,
            'modules/sigesc-modules',
            [
                'moduleName' => $payload['name'],
                'module' => $payload,
                'siblingModules' => $siblingModules,
                'seo' => $this->seo->forModule($slug),
                'prerender' => $this->content->modulePage($payload['name'], $slug),
                'modules' => $allModules,
            ],
            'seo.product',
            [
                'product' => $payload,
                'screenshots' => $payload['screenshots'],
            ]
        );
    }
}
