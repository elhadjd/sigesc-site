<?php

namespace App\Support;

/**
 * Capturas reais do SIGESC Hospitalar / Clínica em public/img/produtos/hospitalar.
 */
class HospitalarMedia
{
    /**
     * @var list<array{key: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        [
            'key' => 'dashboard',
            'file' => 'dashboard.png',
            'title' => 'Painel Clínico e Hospitalar',
            'alt' => 'Painel principal do SIGESC Hospitalar com indicadores de pacientes, filas ativas e atendimentos',
            'summary' => 'Visão em tempo real dos pacientes do dia, atendimentos ativos, filas por especialidade e produtividade.',
        ],
        [
            'key' => 'recepcao',
            'file' => 'recepcao.png',
            'title' => 'Recepção e Admissão',
            'alt' => 'Recepção e abertura de atendimento no SIGESC Hospitalar',
            'summary' => 'Admissão rápida de utentes, abertura de episódios clínicos, prioridades e encaminhamento para triagem.',
        ],
        [
            'key' => 'pacientes',
            'file' => 'pacientes.png',
            'title' => 'Ficheiro Clínico de Pacientes',
            'alt' => 'Lista e processo clínico eletrónico de pacientes no SIGESC Hospitalar',
            'summary' => 'Processo clínico único por paciente com número de processo, alergias, contactos, seguros e histórico.',
        ],
        [
            'key' => 'agenda',
            'file' => 'agenda.png',
            'title' => 'Agenda Médica por Especialidade',
            'alt' => 'Agenda médica e marcação de consultas no SIGESC Hospitalar',
            'summary' => 'Marcações por médico, gabinete e especialidade com confirmação de presença e gestão de encaixes.',
        ],
        [
            'key' => 'urgencia',
            'file' => 'urgencia.png',
            'title' => 'Banco de Urgência e Emergência',
            'alt' => 'Gestão de urgência hospitalar com classificação de risco no SIGESC Hospitalar',
            'summary' => 'Monitorização contínua de entradas urgentes, tempos de espera e prioridade clínica por gravidade.',
        ],
        [
            'key' => 'triagem',
            'file' => 'triagem.png',
            'title' => 'Triagem de Enfermagem',
            'alt' => 'Ecrã de triagem com sinais vitais e classificação de risco no SIGESC Hospitalar',
            'summary' => 'Registo estruturado de tensão arterial, frequência cardíaca, temperatura, SpO2, peso e classificação de risco.',
        ],
        [
            'key' => 'consulta',
            'file' => 'consulta.png',
            'title' => 'Gabinete de Consulta Médica',
            'alt' => 'Prontuário eletrónico e registo de consulta médica no SIGESC Hospitalar',
            'summary' => 'Anamnese, exame físico, diagnóstico CID, prescrição médica, requisição de exames e decisão clínica.',
        ],
        [
            'key' => 'internamento',
            'file' => 'internamento.png',
            'title' => 'Internamento e Gestão de Camas',
            'alt' => 'Mapa de camas e enfermarias de internamento no SIGESC Hospitalar',
            'summary' => 'Controlo de enfermarias, ocupação de camas, evolução diária, prescrição hospitalar e altas clínicas.',
        ],
        [
            'key' => 'laboratorio',
            'file' => 'laboratorio.png',
            'title' => 'Laboratório de Análises Clínicas',
            'alt' => 'Pedidos e resultados de análises laboratoriais no SIGESC Hospitalar',
            'summary' => 'Requisições diretas do consultório, colheita, validação técnica de resultados e histórico laboratorial.',
        ],
        [
            'key' => 'farmacia',
            'file' => 'farmacia.png',
            'title' => 'Farmácia e Catálogo Clínico',
            'alt' => 'Catálogo de medicamentos, lotes e stock farmacêutico no SIGESC Hospitalar',
            'summary' => 'Controlo de fármacos, consumíveis clínicos, validades, fornecedores e dispensa ligada ao atendimento.',
        ],
        [
            'key' => 'faturacao',
            'file' => 'faturacao.png',
            'title' => 'Faturação Clínica e Seguradoras',
            'alt' => 'Faturação clínica em Kwanzas integrada ao SIGESC Comercial',
            'summary' => 'Emissão de faturas e recibos em AOA, copagamentos de seguradoras, Multicaixa e sincronização fiscal AGT.',
        ],
    ];

    /**
     * @return list<array{key: string, src: string, title: string, alt: string, summary: string}>
     */
    public static function all(): array
    {
        $dir = public_path('img/produtos/hospitalar');
        $items = [];

        foreach (self::$catalog as $item) {
            $path = $dir.DIRECTORY_SEPARATOR.$item['file'];
            if (! is_file($path)) {
                continue;
            }

            $items[] = [
                'key' => $item['key'],
                'src' => '/img/produtos/hospitalar/'.$item['file'],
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
