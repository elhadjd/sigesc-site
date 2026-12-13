<?php

namespace App\Support;

/**
 * Capturas reais do SIGESC Pagamento Inteligente (SPI) em public/img/produtos/pagamento-inteligente.
 */
class PagamentoInteligenteMedia
{
    /**
     * @var list<array{key: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        [
            'key' => 'analise-ocr',
            'file' => 'analise-ocr.png',
            'title' => 'Extração OCR e Verificação Determinística Antifraude',
            'alt' => 'Resultados da análise OCR e verificações antifraude de comprovativo bancário angolano no SIGESC Pagamento Inteligente',
            'summary' => 'Extração automática de IBAN, beneficiário, montante em AOA, referência e data com validação contra duplicação.',
        ],
        [
            'key' => 'dashboard',
            'file' => 'dashboard.png',
            'title' => 'Painel de Inteligência e Conformidade de Pagamentos',
            'alt' => 'Painel operacional do SIGESC Pagamento Inteligente com métricas de comprovativos validados e em revisão',
            'summary' => 'Monitorize em tempo real o volume de comprovativos recebidos, aprovados automaticamente e retidos por risco.',
        ],
        [
            'key' => 'documentos',
            'file' => 'documentos.png',
            'title' => 'Central de Comprovativos (BAI, BFA, Atlântico, BIC, Multicaixa)',
            'alt' => 'Lista de comprovativos de transferência e talões Multicaixa Express processados no SIGESC Pagamento Inteligente',
            'summary' => 'Histórico auditável de talões PDF e imagens com estado de processamento assíncrono e rastreabilidade completa.',
        ],
        [
            'key' => 'detalhe-documento',
            'file' => 'detalhe-documento.png',
            'title' => 'Ficha do Comprovativo e Valores Esperados',
            'alt' => 'Detalhe técnico de comprovativo bancário comparado com os dados esperados da fatura no SIGESC SPI',
            'summary' => 'Comparação lado a lado entre os parâmetros esperados pelo ERP e os dados extraídos do ficheiro original.',
        ],
        [
            'key' => 'revisao-manual',
            'file' => 'revisao-manual.png',
            'title' => 'Fila de Revisão Manual para Divergências e Alertas',
            'alt' => 'Fila de revisão humana para comprovativos com divergência de montante ou IBAN no SIGESC Pagamento Inteligente',
            'summary' => 'Isolamento imediato de comprovativos suspeitos, valores divergentes ou IBANs não homologados para decisão financeira.',
        ],
        [
            'key' => 'aplicacoes',
            'file' => 'aplicacoes.png',
            'title' => 'Aplicações Conectadas e Credenciais API',
            'alt' => 'Gestão de aplicações integradas e chaves API no SIGESC Pagamento Inteligente',
            'summary' => 'Ligue o SIGESC Comercial, Clínica, Hotelaria ou lojas e-commerce através de chaves de API isoladas por aplicação.',
        ],
    ];

    /**
     * @return list<array{key: string, src: string, title: string, alt: string, summary: string}>
     */
    public static function all(): array
    {
        $dir = public_path('img/produtos/pagamento-inteligente');
        $items = [];

        foreach (self::$catalog as $item) {
            $path = $dir.DIRECTORY_SEPARATOR.$item['file'];
            if (! is_file($path)) {
                continue;
            }

            $items[] = [
                'key' => $item['key'],
                'src' => '/img/produtos/pagamento-inteligente/'.$item['file'],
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
