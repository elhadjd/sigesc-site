<?php

namespace App\Support;

/**
 * Capturas reais de produção (admin.sisgesc.net) do SIGESC Comercial com nomenclatura estratégica SEO.
 */
class ComercialMedia
{
    public const HERO_FILE = 'software-faturacao-gestao-comercial-sigesc-painel-angola.png';

    /**
     * @var list<array{key: string, group: string, route_hint: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        // Grupo 1 — Faturação & AGT FE
        [
            'key' => 'dashboard',
            'group' => 'Faturação & AGT',
            'route_hint' => 'admin.sisgesc.net',
            'file' => 'software-faturacao-gestao-comercial-sigesc-painel-angola.png',
            'title' => 'Painel Executivo Comercial',
            'alt' => 'Software de faturação e gestão comercial SIGESC em Angola — painel executivo com receitas em Kwanzas, pedidos e Assistente IA',
            'summary' => 'Visão executiva imediata de vendas por canal (POS e Faturas), evolução diária da receita, cobranças, clientes e atalhos rápidos com Voz IA.',
        ],
        [
            'key' => 'faturacao',
            'group' => 'Faturação & AGT',
            'route_hint' => 'admin.sisgesc.net/billing/home',
            'file' => 'software-faturacao-emissao-faturas-proformas-agt-sigesc.png',
            'title' => 'Emissão de Faturas, Proformas e Conta Corrente',
            'alt' => 'Emissão de faturas FT, faturas-recibo FR e proformas PP no software de faturação certificado AGT SIGESC Comercial',
            'summary' => 'Gestão completa de séries FT, FR e PP em Kwanzas, controlo de valores pagos e por liquidar, venda rápida e exportação PDF, Excel e Google Drive.',
        ],
        [
            'key' => 'agt-fe',
            'group' => 'Faturação & AGT',
            'route_hint' => 'admin.sisgesc.net/config/agt-fe/documents',
            'file' => 'faturacao-eletronica-agt-angola-submissao-documentos-sigesc.png',
            'title' => 'Monitor de Faturação Eletrónica AGT (FE/323/AGT/2026)',
            'alt' => 'Monitor de Faturação Eletrónica AGT no SIGESC Comercial com submissão em lotes seguros de faturas e recibos em Angola',
            'summary' => 'Submissão individual e em lotes seguros de Faturas, Recibos e Notas de Crédito à AGT, com assinatura JWS RSA, QR Code e exportação SAF-T (AO).',
        ],

        // Grupo 2 — WhatsApp, Grupos & Redes Meta
        [
            'key' => 'whatsapp-inbox',
            'group' => 'WhatsApp & Meta',
            'route_hint' => 'admin.sisgesc.net/marketing/whatsapp-inbox',
            'file' => 'whatsapp-business-atendimento-conversas-ia-gestao-comercial-sigesc.png',
            'title' => 'WhatsApp Business Live Inbox com IA',
            'alt' => 'Atendimento comercial multiagente no WhatsApp Business integrado ao software de gestão comercial SIGESC com respostas de IA',
            'summary' => 'Caixa de entrada multiagente no número oficial WhatsApp da empresa com áudio, anexos, sugestões de IA e resposta automática assistida.',
        ],
        [
            'key' => 'whatsapp-relatorios',
            'group' => 'WhatsApp & Meta',
            'route_hint' => 'admin.sisgesc.net/marketing/whatsapp-inbox#relatorios',
            'file' => 'whatsapp-relatorios-desempenho-metricas-atendimento-sigesc.png',
            'title' => 'Relatórios de Desempenho WhatsApp (Individuais & Grupos)',
            'alt' => 'Relatórios analíticos de desempenho do WhatsApp no SIGESC Comercial com taxas de sucesso, leitura, resposta e campanhas de grupo',
            'summary' => 'Analise taxa de sucesso global, taxa de resposta 1-para-1 versus campanhas de grupo, mensagens lidas e evolução diária de atendimento.',
        ],
        [
            'key' => 'whatsapp-grupos',
            'group' => 'WhatsApp & Meta',
            'route_hint' => 'admin.sisgesc.net/marketing/whatsapp-inbox#grupos',
            'file' => 'whatsapp-grupos-contactos-segmentacao-campanhas-sigesc.png',
            'title' => 'Gestão de Grupos WhatsApp e Disparos em Massa',
            'alt' => 'Gestão de grupos de contactos WhatsApp e lançamento de campanhas em massa segmentadas no SIGESC Comercial',
            'summary' => 'Organize grupos sincronizados com Clientes, E-mail e SMS, valide números prontos para WhatsApp e lance campanhas em massa aprovadas pela Meta.',
        ],
        [
            'key' => 'facebook-shopping',
            'group' => 'WhatsApp & Meta',
            'route_hint' => 'admin.sisgesc.net/marketing/facebook-shopping',
            'file' => 'facebook-shopping-catalogo-produtos-meta-commerce-sigesc.png',
            'title' => 'Páginas do Facebook, Messenger & Facebook Shopping',
            'alt' => 'Integração Facebook Shopping, Páginas do Facebook e catálogos Meta Commerce sincronizados com o stock do SIGESC Comercial',
            'summary' => 'Gira Páginas do Facebook, publique em simultâneo no Instagram, atenda no Messenger e sincronize catálogos de produtos com o Facebook Shopping.',
        ],

        // Grupo 3 — CRM, SIGESC AI Marketing & Telefonia
        [
            'key' => 'crm-pipeline',
            'group' => 'CRM, IA & Telefonia',
            'route_hint' => 'admin.sisgesc.net/crm/pipeline',
            'file' => 'crm-funil-vendas-kanban-gestao-comercial-sigesc-angola.png',
            'title' => 'CRM Comercial & Pipeline de Vendas Kanban',
            'alt' => 'Funil de vendas Kanban do CRM integrado ao software de gestão comercial e faturação SIGESC em Angola',
            'summary' => 'Acompanhe oportunidades por etapa (Novo, Qualificado, Proposta, Negociação, Ganho), receita ponderada em Kwanzas e conversão direta em fatura.',
        ],
        [
            'key' => 'ai-marketing',
            'group' => 'CRM, IA & Telefonia',
            'route_hint' => 'admin.sisgesc.net/marketing/ai-marketing',
            'file' => 'sigesc-ai-marketing-estudio-visual-geracao-criativos-ia.png',
            'title' => 'SIGESC AI Marketing & Estúdio Visual IA',
            'alt' => 'Estúdio Visual do módulo SIGESC AI Marketing gerando criativos publicitários e campanhas com Inteligência Artificial',
            'summary' => 'Crie textos comerciais, roteiros de Reels e artes publicitárias geradas por IA respeitando rigorosamente a identidade visual e o catálogo da empresa.',
        ],
        [
            'key' => 'telefonia',
            'group' => 'CRM, IA & Telefonia',
            'route_hint' => 'admin.sisgesc.net/marketing/telephony',
            'file' => 'sistema-telefonia-cloud-voip-central-chamadas-comercial-sigesc.png',
            'title' => 'Telefonia na Cloud VoIP & Videoconferências',
            'alt' => 'Consola de Telefonia na Cloud VoIP e gestão de linhas telefónicas empresariais no SIGESC Comercial',
            'summary' => 'Gira linhas telefónicas empresariais, softphone WebRTC, histórico de chamadas da equipa e salas de videoconferência HD sem sair do ERP.',
        ],

        // Grupo 4 — PDV, Stock & Compras
        [
            'key' => 'pdv-terminal',
            'group' => 'PDV, Stock & Compras',
            'route_hint' => 'admin.sisgesc.net/point-of-sale',
            'file' => 'sistema-ponto-de-venda-pos-faturacao-balcao-sigesc-angola.png',
            'title' => 'Ponto de Venda (PDV / POS) Rápido em Kwanzas',
            'alt' => 'Terminal Ponto de Venda POS do software de faturação SIGESC Comercial com carrinho ativo em Kwanzas e teclado tátil',
            'summary' => 'Faturação rápida de balcão com grelha visual, leitor de código de barras, teclado tátil, operação offline e fecho auditado por sessão de caixa.',
        ],
        [
            'key' => 'stock-resumo',
            'group' => 'PDV, Stock & Compras',
            'route_hint' => 'admin.sisgesc.net/stock-management/summary',
            'file' => 'gestao-stock-inventario-valorizacao-margem-armazens-sigesc.png',
            'title' => 'Gestão de Stock, Valorização e Margem Bruta',
            'alt' => 'Resumo analítico de gestão de stock e valorização de inventário multiarmazém em Kwanzas no SIGESC Comercial',
            'summary' => 'Controle valor de venda estimado, custo de aquisição, lucro potencial, margem média, lotes/validades e ranking dos produtos mais rentáveis.',
        ],
        [
            'key' => 'compras',
            'group' => 'PDV, Stock & Compras',
            'route_hint' => 'admin.sisgesc.net/purchases',
            'file' => 'gestao-compras-pedidos-encomendas-fornecedores-sigesc.png',
            'title' => 'Gestão de Compras e Fornecedores',
            'alt' => 'Módulo de gestão de compras e pedidos a fornecedores no software ERP SIGESC Comercial em Angola',
            'summary' => 'Emita pedidos de compra por armazém, acompanhe cotações e faturas pagas a fornecedores e atualize automaticamente existências e custos.',
        ],

        // Grupo 5 — Tesouraria, RH & Contratos
        [
            'key' => 'tesouraria',
            'group' => 'Tesouraria, RH & Contratos',
            'route_hint' => 'admin.sisgesc.net/finance',
            'file' => 'gestao-tesouraria-inteligencia-financeira-fluxo-caixa-sigesc.png',
            'title' => 'Tesouraria & Centro de Inteligência Financeira',
            'alt' => 'Centro de Inteligência Financeira e gestão de tesouraria com cofre fiscal e projeção de fluxo de caixa no SIGESC Comercial',
            'summary' => 'Cofre Fiscal (IVA + IRT + INSS reservado), caixa livre real, ponto de equilíbrio (break-even), alertas de atraso e projeção a 30/60/90 dias.',
        ],
        [
            'key' => 'rh-impostos',
            'group' => 'Tesouraria, RH & Contratos',
            'route_hint' => 'admin.sisgesc.net/employees/analis',
            'file' => 'processamento-salarial-folha-pagamento-rh-angola-sigesc.png',
            'title' => 'Recursos Humanos, Folha Salarial, IRT & INSS',
            'alt' => 'Processamento salarial mensal em Kwanzas com IRT e Segurança Social INSS de Angola no SIGESC Comercial',
            'summary' => 'Folha salarial completa com horas, subsídios, coordenadas bancárias, Mapa Mensal de Remunerações IRT (Portal do Contribuinte AGT) e INSS.',
        ],
        [
            'key' => 'contratos',
            'group' => 'Tesouraria, RH & Contratos',
            'route_hint' => 'admin.sisgesc.net/client-contracts',
            'file' => 'gestao-subscricoes-recorrentes-avencas-faturacao-sigesc.png',
            'title' => 'Contratos Comerciais, Avenças & Subscrições',
            'alt' => 'Gestão de contratos de clientes e subscrições recorrentes mensais em Kwanzas no SIGESC Comercial',
            'summary' => 'Formalize contratos com clientes e colaboradores, gira modelos contratuais e automatize a cobrança recorrente de avenças e planos mensais.',
        ],

        // Grupo 6 — E-Commerce & Relatórios
        [
            'key' => 'loja-virtual',
            'group' => 'E-Commerce & Relatórios',
            'route_hint' => 'admin.sisgesc.net/e-commerce/products',
            'file' => 'ecommerce-catalogo-produtos-loja-virtual-integrada-sigesc.png',
            'title' => 'E-Commerce, Loja Virtual & Links de Encomenda',
            'alt' => 'Catálogo de produtos E-Commerce e Loja Virtual integrada à faturação e stock do SIGESC Comercial',
            'summary' => 'Publique artigos do armazém na sua Loja Virtual ({loja}.sisgesc.net) e partilhe links públicos de encomenda e marcações com QR Code.',
        ],
        [
            'key' => 'relatorios',
            'group' => 'E-Commerce & Relatórios',
            'route_hint' => 'admin.sisgesc.net/billing/analis',
            'file' => 'relatorios-faturacao-vendas-lucro-gestao-comercial-sigesc.png',
            'title' => 'Central de Relatórios Comerciais e Fiscais',
            'alt' => 'Relatório analítico de faturação, vendas, custos e lucro com exportação PDF e CSV no SIGESC Comercial',
            'summary' => 'Relatórios executivos de faturação, tesouraria, CRM, desempenho WhatsApp, stock e RH exportáveis num clique em PDF, Excel e CSV.',
        ],
    ];

    /**
     * @return list<array{key: string, group: string, route_hint: string, src: string, title: string, alt: string, summary: string}>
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
                'group' => $item['group'],
                'route_hint' => $item['route_hint'],
                'src' => '/img/comercial/'.$item['file'],
                'title' => $item['title'],
                'alt' => $item['alt'],
                'summary' => $item['summary'],
            ];
        }

        return $items;
    }

    public static function heroSrc(): string
    {
        return '/img/comercial/'.self::HERO_FILE;
    }
}
