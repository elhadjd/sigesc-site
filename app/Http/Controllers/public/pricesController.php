<?php

namespace App\Http\Controllers\public;

use App\Http\Controllers\Controller;
use App\Services\Seo\SeoBuilder;
use App\Support\CrawlerDetector;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class pricesController extends Controller
{
    public function __construct(
        protected SeoBuilder $seo
    ) {}

    public function index(Request $request)
    {
        $seo = $this->seo->forPrices();
        $prerender = [
            'kicker' => 'Planos',
            'headline' => 'Preços SIGESC para PME em Angola',
            'lead' => 'Escolha o plano adequado ao tamanho e às necessidades da sua empresa. Software de gestão comercial com PDV, stock e faturação.',
            'sections' => [
                [
                    'heading' => 'O que está incluído',
                    'items' => [
                        'Gestão comercial e PDV',
                        'Controlo de inventário',
                        'Relatórios e apoio à decisão',
                        'Atualizações e suporte',
                    ],
                ],
            ],
            'links' => [
                ['href' => url('/solutions'), 'label' => 'Ver soluções'],
                ['href' => url('/contact'), 'label' => 'Pedir proposta'],
                ['href' => url('/downloads'), 'label' => 'Download'],
            ],
        ];

        return $this->renderPublicPage($request, 'prices/index', [
            'plans' => null,
            'seo' => $seo,
            'prerender' => $prerender,
        ]);
    }

    public function newCompanyPage(Request $request, $plan)
    {
        $base = (string) config('sigesc.getting_started_url', 'https://admin.sisgesc.net/getting-started');
        $query = array_merge($request->query(), ['plan' => (string) $plan]);

        return redirect()->away($base.'?'.http_build_query($query));
    }
}
