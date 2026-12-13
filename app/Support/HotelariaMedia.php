<?php

namespace App\Support;

/**
 * Capturas reais do SIGESC Hotelaria PMS em public/img/produtos/hotelaria.
 */
class HotelariaMedia
{
    /**
     * @var list<array{key: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        [
            'key' => 'quadro-quartos',
            'file' => 'quadro-quartos.png',
            'title' => 'Quadro Operacional de Quartos (Room Rack)',
            'alt' => 'Quadro de operações de quartos com estado de ocupação, governança e manutenção no SIGESC Hotelaria',
            'summary' => 'Validação tripla de prontidão (ocupação, limpeza e manutenção) por andar e tipologia antes do check-in.',
        ],
        [
            'key' => 'dashboard',
            'file' => 'dashboard.png',
            'title' => 'Painel Hoteleiro e Indicadores PMS',
            'alt' => 'Painel geral de gestão hoteleira no SIGESC Hotelaria',
            'summary' => 'Taxa de ocupação, chegadas e partidas do dia, quartos disponíveis, receita operacional e alertas.',
        ],
        [
            'key' => 'frontdesk',
            'file' => 'frontdesk.png',
            'title' => 'Recepção Front Desk (Check-in & Check-out)',
            'alt' => 'Consola de recepção Front Desk do SIGESC Hotelaria para chegadas e saídas',
            'summary' => 'Fluxo rápido de recepção para chegadas confirmadas, walk-ins, acompanhantes e fecho de estadia.',
        ],
        [
            'key' => 'reservas',
            'file' => 'reservas.png',
            'title' => 'Central de Reservas Individuais e Corporativas',
            'alt' => 'Gestão de reservas hoteleiras em Kwanzas no SIGESC Hotelaria',
            'summary' => 'Reservas diretas, agências e empresas com tarifas em AOA, pedidos especiais e histórico auditável.',
        ],
        [
            'key' => 'calendario',
            'file' => 'calendario.png',
            'title' => 'Mapa de Ocupação e Calendário (Tape Chart)',
            'alt' => 'Calendário visual de ocupação hoteleira por quarto e data no SIGESC Hotelaria',
            'summary' => 'Planeamento visual de disponibilidade por quarto e horizonte temporal para evitar overbooking.',
        ],
        [
            'key' => 'estadias',
            'file' => 'estadias.png',
            'title' => 'Estadias Ativas, Fólios e Consumos Extras',
            'alt' => 'Gestão de estadias ativas, fólios de hóspedes e lançamentos de consumo no SIGESC Hotelaria',
            'summary' => 'Lançamento de diárias, restaurante, minibar e lavandaria em múltiplos fólios (hóspede ou empresa).',
        ],
        [
            'key' => 'governanca',
            'file' => 'governanca.png',
            'title' => 'Governança (Housekeeping) e Manutenção',
            'alt' => 'Fila operacional de limpeza, vistoria e governança hoteleira no SIGESC Hotelaria',
            'summary' => 'Atribuição de tarefas de limpeza, turnovers urgentes, inspeção de supervisão e bloqueios de manutenção.',
        ],
        [
            'key' => 'relatorios',
            'file' => 'relatorios.png',
            'title' => 'Night Audit, ADR, RevPAR e Integração Fiscal',
            'alt' => 'Relatórios operacionais hoteleiros com ADR, RevPAR e fecho diário no SIGESC Hotelaria',
            'summary' => 'Auditoria noturna automatizada, métricas hoteleiras (ADR e RevPAR) e emissão fiscal via SIGESC Comercial.',
        ],
    ];

    /**
     * @return list<array{key: string, src: string, title: string, alt: string, summary: string}>
     */
    public static function all(): array
    {
        $dir = public_path('img/produtos/hotelaria');
        $items = [];

        foreach (self::$catalog as $item) {
            $path = $dir.DIRECTORY_SEPARATOR.$item['file'];
            if (! is_file($path)) {
                continue;
            }

            $items[] = [
                'key' => $item['key'],
                'src' => '/img/produtos/hotelaria/'.$item['file'],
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
