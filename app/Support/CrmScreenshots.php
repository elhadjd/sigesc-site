<?php

namespace App\Support;

class CrmScreenshots
{
    public static function all(): array
    {
        return [
            [
                'key' => 'pipeline',
                'src' => '/img/comercial/crm-pipeline.png',
                'title' => 'Funil de Vendas Kanban',
                'alt' => 'Pipeline Kanban de oportunidades comerciais no CRM do SIGESC Comercial',
                'summary' => 'Arraste negócios entre etapas do funil, acompanhe valores previstos em Kwanzas e feche propostas.',
            ],
            [
                'key' => 'painel',
                'src' => '/img/comercial/crm-painel.png',
                'title' => 'Painel Comercial e Taxas de Conversão',
                'alt' => 'Dashboard analítico do CRM no SIGESC Comercial',
                'summary' => 'Indicadores de leads qualificados, metas da equipa comercial, tarefas do dia e receitas ganhas.',
            ],
            [
                'key' => 'whatsapp',
                'src' => '/img/comercial/whatsapp-inbox.png',
                'title' => 'WhatsApp Live Inbox Integrado ao CRM',
                'alt' => 'Atendimento WhatsApp Live Inbox ligado às fichas de clientes do CRM SIGESC',
                'summary' => 'Responda a clientes via WhatsApp, Instagram e Messenger diretamente ligados ao histórico comercial.',
            ],
        ];
    }

    public static function heroSrc(): ?string
    {
        return '/img/comercial/crm-pipeline.png';
    }
}
