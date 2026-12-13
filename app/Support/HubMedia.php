<?php

namespace App\Support;

/**
 * Capturas do produto SIGESC HUB em public/img/produtos/hub.
 */
class HubMedia
{
    /**
     * @var list<array{key: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        [
            'key' => 'dashboard',
            'file' => 'dashboard.png',
            'title' => 'Painel Multiempresa Consolidado',
            'alt' => 'Painel consolidado do SIGESC HUB com indicadores multiempresa em Kwanzas',
            'summary' => 'Consolide vendas, impostos, documentos AGT e colaboradores de todas as empresas do grupo num único ecrã.',
        ],
        [
            'key' => 'contabilidade',
            'file' => 'contabilidade.png',
            'title' => 'Contabilidade Geral (PGC Angola) e Balancete',
            'alt' => 'Balancete analítico consolidado segundo o Plano Geral de Contabilidade de Angola no SIGESC HUB',
            'summary' => 'Plano Geral de Contabilidade angolano, diários, lançamentos por partidas dobradas, razão e balancete.',
        ],
        [
            'key' => 'vendas',
            'file' => 'vendas.png',
            'title' => 'Faturação e Vendas do Grupo',
            'alt' => 'Registo centralizado de documentos fiscais AGT de várias empresas no SIGESC HUB',
            'summary' => 'Acompanhe faturas FT, FR, RC e NC sincronizadas de cada empresa comercial, clínica ou hotel do grupo.',
        ],
        [
            'key' => 'empresas',
            'file' => 'empresas.png',
            'title' => 'Carteira de Sociedades e Gabinete Contabilístico',
            'alt' => 'Gestão de várias empresas e NIFs angolanos num único login no SIGESC HUB',
            'summary' => 'Ideal para holdings e gabinetes de contabilidade: alterne entre vista de grupo e vista individual sem trocar de login.',
        ],
    ];

    /**
     * @return list<array{key: string, src: string, title: string, alt: string, summary: string}>
     */
    public static function all(): array
    {
        $dir = public_path('img/produtos/hub');
        $items = [];

        foreach (self::$catalog as $item) {
            $path = $dir.DIRECTORY_SEPARATOR.$item['file'];
            if (! is_file($path)) {
                continue;
            }

            $items[] = [
                'key' => $item['key'],
                'src' => '/img/produtos/hub/'.$item['file'],
                'title' => $item['title'],
                'alt' => $item['alt'],
                'summary' => $item['summary'],
            ];
        }

        return $items;
    }

    public static function heroSrc(): ?string
    {
        $all = self::all();

        return $all[0]['src'] ?? null;
    }
}
