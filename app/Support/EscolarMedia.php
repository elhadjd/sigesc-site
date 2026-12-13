<?php

namespace App\Support;

/**
 * Capturas reais do SIGESC Escolar em public/img/produtos/escolar.
 */
class EscolarMedia
{
    /**
     * @var list<array{key: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        [
            'key' => 'dashboard',
            'file' => 'dashboard.png',
            'title' => 'Painel Académico e Operacional',
            'alt' => 'Dashboard do SIGESC Escolar com total de formandos, matrículas, aulas do dia e exames agendados',
            'summary' => 'Acompanhe formandos ativos, evolução de inscrições, agenda diária de aulas e exames marcados.',
        ],
        [
            'key' => 'formandos',
            'file' => 'formandos.png',
            'title' => 'Gestão de Alunos e Formandos',
            'alt' => 'Lista e fichas individuais de formandos no SIGESC Escolar',
            'summary' => 'Cadastro completo com código de formando, documentação, estado académico, contactos e histórico financeiro.',
        ],
        [
            'key' => 'matriculas',
            'file' => 'matriculas.png',
            'title' => 'Matrículas, Cursos e Categorias',
            'alt' => 'Controlo de matrículas por curso e categoria de carta no SIGESC Escolar',
            'summary' => 'Inscrição estruturada por curso, turma ou categoria (A, B, C, D) com geração automática de obrigações.',
        ],
        [
            'key' => 'aulas',
            'file' => 'aulas.png',
            'title' => 'Planeamento de Aulas Práticas e Teóricas',
            'alt' => 'Calendário e registo de aulas práticas com instrutor e viatura no SIGESC Escolar',
            'summary' => 'Marcação de aulas sem conflitos de horário entre formando, instrutor e viatura alocada.',
        ],
        [
            'key' => 'viaturas',
            'file' => 'viaturas.png',
            'title' => 'Frota de Formação e Instrutores',
            'alt' => 'Gestão de frota de viaturas e disponibilidade operacional no SIGESC Escolar',
            'summary' => 'Controlo de matrículas automóveis, categorias habilitadas, disponibilidade e estados de manutenção.',
        ],
        [
            'key' => 'exames',
            'file' => 'exames.png',
            'title' => 'Pautas e Marcação de Exames',
            'alt' => 'Gestão de exames teóricos e práticos com registo de aprovação no SIGESC Escolar',
            'summary' => 'Acompanhamento de exames teóricos e práticos, convocatórias, presenças e taxas de aprovação.',
        ],
        [
            'key' => 'mensalidades',
            'file' => 'mensalidades.png',
            'title' => 'Propinas, Taxas e Finanças Escolares',
            'alt' => 'Controlo de propinas, mensalidades, bolsas e pagamentos em atraso no SIGESC Escolar',
            'summary' => 'Gestão de mensalidades, taxas de inscrição e exame, descontos/bolsas e sincronização com faturação AGT.',
        ],
        [
            'key' => 'relatorios',
            'file' => 'relatorios.png',
            'title' => 'Relatórios Pedagógicos e Financeiros',
            'alt' => 'Relatórios de aproveitamento académico e cobrança no SIGESC Escolar',
            'summary' => 'Indicadores de desempenho por instrutor, ocupação de frota, inadimplência e receita realizada.',
        ],
    ];

    /**
     * @return list<array{key: string, src: string, title: string, alt: string, summary: string}>
     */
    public static function all(): array
    {
        $dir = public_path('img/produtos/escolar');
        $items = [];

        foreach (self::$catalog as $item) {
            $path = $dir.DIRECTORY_SEPARATOR.$item['file'];
            if (! is_file($path)) {
                continue;
            }

            $items[] = [
                'key' => $item['key'],
                'src' => '/img/produtos/escolar/'.$item['file'],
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
