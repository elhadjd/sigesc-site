<?php

namespace App\Support;

/**
 * Capturas reais do SIGESC Odonto em public/img/produtos/odonto.
 */
class OdontoMedia
{
    /**
     * @var list<array{key: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        [
            'key' => 'odontograma',
            'file' => 'odontograma.png',
            'title' => 'Odontograma Interactivo FDI (32 e 20 Dentes)',
            'alt' => 'Odontograma interactivo FDI permanente e decíduo no SIGESC Odonto',
            'summary' => 'Mapeamento visual dente a dente e face a face (cárie, restauração, endodontia, coroa, implante e extração).',
        ],
        [
            'key' => 'plano-tratamento',
            'file' => 'plano-tratamento.png',
            'title' => 'Orçamentos e Planos de Tratamento Multifase',
            'alt' => 'Plano de reabilitação oral multifase e orçamento dentário no SIGESC Odonto',
            'summary' => 'Estruture planos clínicos por fases (saneamento, endodontia, prótese e implantologia) com orçamento aprovado.',
        ],
        [
            'key' => 'painel-dia',
            'file' => 'painel-dia.png',
            'title' => 'Painel da Cadeira, Laboratório de Prótese e Retornos',
            'alt' => 'Painel diário de medicina dentária com fila de cadeira, ordens de prótese e retornos no SIGESC Odonto',
            'summary' => 'Controle pacientes em cadeira, trabalhos externos de laboratório CAD/CAM (escala Vita) e alertas de recall.',
        ],
        [
            'key' => 'gestao-repasse',
            'file' => 'gestao-repasse.png',
            'title' => 'Produtividade Clínica e Comissões de Médicos Dentistas',
            'alt' => 'Gestão de produtividade odontológica e cálculo automático de repasse por dentista no SIGESC Odonto',
            'summary' => 'Apuramento transparente da produção concluída, taxa de aprovação de orçamentos e repasse percentual por dentista.',
        ],
    ];

    /**
     * @return list<array{key: string, src: string, title: string, alt: string, summary: string}>
     */
    public static function all(): array
    {
        $dir = public_path('img/produtos/odonto');
        $items = [];

        foreach (self::$catalog as $item) {
            $path = $dir.DIRECTORY_SEPARATOR.$item['file'];
            if (! is_file($path)) {
                continue;
            }

            $items[] = [
                'key' => $item['key'],
                'src' => '/img/produtos/odonto/'.$item['file'],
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
