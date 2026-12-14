<?php

namespace App\Support;

class CrmScreenshots
{
    public const HERO_SRC = '/img/comercial/crm-funil-vendas-kanban-gestao-comercial-sigesc-angola.png';

    public static function all(): array
    {
        return [
            [
                'key' => 'pipeline',
                'src' => self::HERO_SRC,
                'title' => 'Funil de Vendas Kanban',
                'alt' => 'Pipeline Kanban de oportunidades comerciais no CRM do software de gestão comercial SIGESC em Angola',
                'summary' => 'Arraste negócios entre etapas do funil, acompanhe valores previstos em Kwanzas e converta propostas ganhas em faturas AGT.',
            ],
            [
                'key' => 'painel',
                'src' => '/img/comercial/crm-painel-executivo-relacionamento-clientes-vendas-sigesc.png',
                'title' => 'Central de Relacionamento e Previsão Comercial',
                'alt' => 'Painel executivo do CRM no SIGESC Comercial com receita faturada, pipeline ponderado e ciclo médio de vendas',
                'summary' => 'Indicadores reais de receita faturada vs. pipeline aberto, taxa de conversão, ciclo médio de fecho e alertas comerciais.',
            ],
            [
                'key' => 'relatorios-crm',
                'src' => '/img/comercial/relatorios-crm-conversao-metas-equipa-comercial-sigesc.png',
                'title' => 'Relatórios do CRM e Performance da Equipa',
                'alt' => 'Relatórios analíticos de funil, metas e desempenho da equipa comercial no CRM SIGESC',
                'summary' => 'Exporte relatórios executivos em PDF Gestão, XLSX ou CSV com análise de ganhos, perdas e cumprimento de objetivos.',
            ],
            [
                'key' => 'omnicanal-crm',
                'src' => '/img/comercial/caixa-entrada-omnicanal-whatsapp-instagram-messenger-crm-sigesc.png',
                'title' => 'Caixa Unificada WhatsApp, Instagram & Messenger no CRM',
                'alt' => 'Caixa de entrada omnicanal WhatsApp, Instagram e Messenger ligada diretamente ao negócio ganho no CRM SIGESC',
                'summary' => 'Abra o negócio no CRM diretamente a partir da conversa com o cliente no WhatsApp, Instagram ou Facebook Messenger.',
            ],
        ];
    }

    public static function heroSrc(): ?string
    {
        return self::HERO_SRC;
    }
}
