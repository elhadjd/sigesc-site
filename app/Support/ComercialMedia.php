<?php

namespace App\Support;

/**
 * Capturas reais do SIGESC Comercial (Novo Layout) em public/img/comercial.
 */
class ComercialMedia
{
    /**
     * @var list<array{key: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        [
            'key' => 'dashboard',
            'file' => 'dashboard.png',
            'title' => 'Painel Executivo em Tempo Real',
            'alt' => 'Painel executivo do SIGESC Comercial com vendas, tesouraria e indicadores em Kwanzas',
            'summary' => 'Visão imediata de vendas, receitas, despesas, stock crítico e documentos fiscais emitidos.',
        ],
        [
            'key' => 'faturacao',
            'file' => 'faturacao.png',
            'title' => 'Faturação Comercial e Conta Corrente',
            'alt' => 'Emissão e gestão de faturas FT, FR, PP, RC e NC no SIGESC Comercial',
            'summary' => 'Emita faturas, faturas-recibo, proformas, notas de crédito e recibos com IVA 14% e retenção 6,5%.',
        ],
        [
            'key' => 'agt-fe',
            'file' => 'agt-fe.png',
            'title' => 'Faturação Eletrónica Certificada AGT (FE/323/AGT/2026)',
            'alt' => 'Consola de Faturação Eletrónica AGT no SIGESC Comercial com séries fiscais e submissão JWS',
            'summary' => 'Séries eletrónicas AGT, assinatura JWS RSA, QR Code fiscal, consulta NIF, envio em massa e SAF-T AO.',
        ],
        [
            'key' => 'ia-copilot',
            'file' => 'ia-copilot.png',
            'title' => 'Assistente Inteligente Copilot ERP',
            'alt' => 'Assistente de Inteligência Artificial Copilot integrado ao SIGESC Comercial',
            'summary' => 'Consulte vendas, margens, clientes devedores e previsões de stock conversando em português com dados reais.',
        ],
        [
            'key' => 'pdv-terminal',
            'file' => 'pdv-terminal.png',
            'title' => 'Ponto de Venda (PDV) Rápido e Offline',
            'alt' => 'Terminal de Ponto de Venda PDV do SIGESC Comercial com leitor de código de barras e Multicaixa',
            'summary' => 'Atendimento rápido de balcão com leitura EAN/QR, múltiplos pagamentos, fecho de turno e operação offline.',
        ],
        [
            'key' => 'restaurante-pedidos',
            'file' => 'restaurante-pedidos.png',
            'title' => 'POS Restauração, Mesas e Cozinha',
            'alt' => 'Gestão de salas, mesas e pedidos de cozinha no módulo de Restauração do SIGESC Comercial',
            'summary' => 'Mapa de salas e mesas, comandas digitais para cozinha e bar, reservas, takeaway e divisão de conta.',
        ],
        [
            'key' => 'stock-produtos',
            'file' => 'stock-produtos.png',
            'title' => 'Inventário Multiarmazém, Lotes e Validades',
            'alt' => 'Catálogo de produtos e gestão de stock multiarmazém no SIGESC Comercial',
            'summary' => 'Controlo rigoroso de existências por loja e armazém, transferências, lotes, validades e alertas de rutura.',
        ],
        [
            'key' => 'crm-pipeline',
            'file' => 'crm-pipeline.png',
            'title' => 'CRM Comercial e Funil Kanban',
            'alt' => 'Funil de vendas Kanban do CRM integrado ao SIGESC Comercial',
            'summary' => 'Acompanhe leads, oportunidades, propostas e conversão direta em fatura sem duplicar dados.',
        ],
        [
            'key' => 'whatsapp-inbox',
            'file' => 'whatsapp-inbox.png',
            'title' => 'WhatsApp Live Inbox & Agente Meta AI',
            'alt' => 'Caixa de entrada multiagente WhatsApp Live Inbox no SIGESC Comercial',
            'summary' => 'Atendimento multiagente em tempo real para WhatsApp, Instagram e Messenger com respostas automáticas por IA.',
        ],
        [
            'key' => 'conferencia-sala',
            'file' => 'conferencia-sala.png',
            'title' => 'Chamadas VoIP e Videoconferências HD',
            'alt' => 'Sala de videoconferência integrada no SIGESC Comercial',
            'summary' => 'Reuniões de equipa e apresentações a clientes com partilha de ecrã, gravação e chat sem sair do ERP.',
        ],
        [
            'key' => 'rh-impostos',
            'file' => 'rh-impostos.png',
            'title' => 'Recursos Humanos, Salários, IRT e INSS',
            'alt' => 'Processamento salarial com cálculo automático de IRT e INSS de Angola no SIGESC Comercial',
            'summary' => 'Folha salarial angolana com cálculo automático de IRT (OGE 2026), Segurança Social 3%/8%, subsídios e recibos.',
        ],
        [
            'key' => 'loja-virtual',
            'file' => 'loja-virtual.png',
            'title' => 'Loja Virtual ({loja}.sisgesc.net) e Marketplace',
            'alt' => 'Gestão de Loja Virtual com subdomínio próprio e sincronização de stock no SIGESC Comercial',
            'summary' => 'Venda online 24/7 com subdomínio próprio gratuito, stock sincronizado em tempo real e ligação ao Marketplace.',
        ],
    ];

    /**
     * @return list<array{key: string, src: string, title: string, alt: string, summary: string}>
     */
    public static function all(): array
    {
        $dir = public_path('img/comercial');
        $items = [];

        foreach (self::$catalog as $item) {
            $path = $dir.DIRECTORY_SEPARATOR.$item['file'];
            if (! is_file($path)) {
                continue;
            }

            $items[] = [
                'key' => $item['key'],
                'src' => '/img/comercial/'.$item['file'],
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
