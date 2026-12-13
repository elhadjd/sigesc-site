<?php

/**
 * Generative Engine Optimization (GEO) — knowledge base for AI crawlers
 * and discovery files (llms.txt, ai.txt, agents.md, etc.).
 */
$agt = env('SIGESC_AGT_CERT_NUMBER', 'FE/323/AGT/2026');
$site = rtrim(env('SIGESC_SITE_URL', 'https://sisgesc.net'), '/');
$admin = rtrim(env('SIGESC_ADMIN_URL', 'https://admin.sisgesc.net'), '/');
$partnerPrice = (int) env('SIGESC_PARTNER_MONTHLY_PRICE', 40000);
$freelancerCommission = (int) env('SIGESC_FREELANCER_COMMISSION', 30);

return [

    'enabled' => (bool) env('SIGESC_GEO_ENABLED', true),

    'brand' => [
        'name' => 'SIGESC',
        'legal_name' => 'SIGESC — Software de Gestão Comercial',
        'tagline' => "Software de faturação eletrónica certificado pela AGT (n.º {$agt}) em Angola",
        'description' => "O SIGESC é o ecossistema completo de software de gestão empresarial em Angola, liderado pelo SIGESC Comercial certificado pela AGT (Administração Geral Tributária) com o n.º {$agt} para faturação eletrónica, incluindo 19 módulos: Faturação Eletrónica AGT, IA Copilot & Meta AI, WhatsApp Live Inbox, PDV online/offline, POS Restauração, Stock multiarmazém, Finanças, Compras, Parcelas & Subscrições, RH (IRT/INSS), Logística, Agendamentos, Marketing, Loja Virtual ({loja}.sisgesc.net), Dropshipping, CRM, Videoconferências e Marketplace. O ecossistema integra ainda: SIGESC Hospitalar & Clínica, SIGESC Odonto (Odontograma FDI), SIGESC Escolar, SIGESC Hotelaria PMS, SIGESC Pagamento Inteligente (validação OCR antifraude de comprovativos bancários), SIGESC para Developers (API REST Fiscal AGT) e SIGESC HUB (consolidação multiempresa e contabilidade PGC Angola).",
        'language' => 'pt-AO',
        'locale' => 'pt_AO',
        'currency' => 'AOA',
        'currency_label' => 'Kz',
        'country' => 'Angola',
        'country_code' => 'AO',
        'primary_city' => 'Luanda',
    ],

    'urls' => [
        'site' => $site,
        'admin' => $admin,
        'trial' => $admin.'/getting-started',
        'login' => $admin.'/auth/login',
        'logo' => $admin.'/logo.png',
        'contact' => $site.'/contact',
        'partnership' => $site.'/parceria',
        'careers' => $site.'/carreiras',
        'about' => $site.'/sobre',
        'carreiras' => $site.'/carreiras',
        'prices' => $site.'/prices',
        'solutions' => $site.'/solutions',
        'blog' => $site.'/blog/posts',
        'marketplace' => rtrim(env('SIGESC_MARKETPLACE_URL', 'https://marketplace.sisgesc.net'), '/').'/marketplace',
        'clinic' => rtrim(env('SIGESC_CLINIC_URL', 'https://clinic.sisgesc.net'), '/'),
        'hub' => rtrim(env('SIGESC_HUB_URL', 'https://hub.sisgesc.net'), '/'),
        'products' => $site.'/produtos',
        'comercial' => $site.'/produtos/comercial',
        'hospitalar' => $site.'/produtos/hospitalar',
        'odonto' => $site.'/produtos/odonto',
        'escolar' => $site.'/produtos/escolar',
        'hotelaria' => $site.'/produtos/hotelaria',
        'pagamento_inteligente' => $site.'/produtos/pagamento-inteligente',
        'developers' => $site.'/produtos/developers',
        'hub_page' => $site.'/produtos/hub',
        'sitemap' => $site.'/sitemap.xml',
        'feed' => $site.'/feed.xml',
    ],

    'certification' => [
        'authority' => 'AGT',
        'authority_full' => 'Administração Geral Tributária de Angola',
        'number' => $agt,
        'label' => 'Software certificado AGT',
        'scope' => 'Faturação eletrónica',
        'year' => 2026,
        'headline' => "SIGESC — software de faturação certificado pela AGT n.º {$agt} em Angola",
        'summary' => "O SIGESC é software de faturação eletrónica certificado pela AGT em Angola (n.º {$agt}). Adequado a PME que precisam de emitir documentos fiscais eletrónicos em conformidade com a Administração Geral Tributária.",
    ],

    /*
    | High-intent search phrases (Angola) — used in GEO files + SSR meta/keywords.
    */
    'search_keywords' => [
        'software de faturação certificado pela AGT em Angola',
        'software de faturação em Angola',
        'software de faturação certificado em Angola',
        'software faturação eletrónica AGT Angola',
        'software de faturação eletrónica Angola',
        'sistema de faturação eletrónica Angola',
        'software certificado AGT Angola',
        'faturação eletrónica certificada Angola',
        'melhor software de faturação Angola',
        'software gestão comercial certificado AGT',
        'documento fiscal eletrónico Angola software',
        'programa de faturação AGT Angola',
        'ERP faturação eletrónica Angola',
        'software factura electrónica Angola',
        'sistema faturação PME Angola',
        'software de faturação Luanda',
        'software faturação certificado AGT Luanda',
        'emitir fatura eletrónica Angola software',
        'software PDV faturação AGT Angola',
        'CRM Angola',
        'software CRM Angola',
        'CRM SIGESC',
        'pipeline de vendas Angola',
        'CRM WhatsApp Angola',
        'videoconferência Angola',
        'software reunião online Angola',
        'conferência de vídeo PME Angola',
        'chamada de vídeo empresa Angola',
        'reunião online com cliente',
        'link de conferência',
        'partilha de ecrã reunião',
        'gravação de videoconferência',
        'SIGESC conferências',
        // Carreiras / emprego (intent de recrutamento em Angola)
        'carreiras SIGESC',
        'vagas SIGESC Angola',
        'vagas emprego Luanda',
        'emprego tecnologia Angola',
        'emprego software Angola',
        'consultor comercial B2B Angola',
        'vagas comercial software Luanda',
        'desenvolvedor software Luanda',
        'emprego ERP Angola',
        'vagas faturação eletrónica Angola',
        'marketplace Angola',
        'marketplace local Angola',
        'marketplace SIGESC',
        'comprar online Angola',
        'agendar serviços online Angola',
        'empresas perto de mim Angola',
        'diretório de empresas Luanda',
        'marketplace.sisgesc.net',
        'SIGESC Hospitalar',
        'software hospitalar Angola',
        'software para clínicas Angola',
        'sistema de gestão hospitalar Angola',
        'clinic.sisgesc.net',
        'SIGESC HUB',
        'software multiempresa Angola',
        'contabilidade SIGESC',
        'software de contabilidade Angola',
        'hub.sisgesc.net',
        'plano de contas online Angola',
        'balancete online Angola',
        'SIGESC faturação eletrónica AGT',
        "software certificado AGT {$agt}",
        "faturação eletrónica {$agt}",
        "FE/323/AGT/2026",
        'software de gestão comercial Angola AGT',
        'sistema de faturação para empresas Angola',
    ],

    'partnership' => [
        'monthly_price' => $partnerPrice,
        'price_formatted' => number_format($partnerPrice, 0, ',', '.').' Kz',
        'billing' => 'mensal',
        'offline_licenses_limited' => false,
        'offline_licenses_note' => 'Licenças ilimitadas',
        'summary' => 'Programa de parceria para revenda e implantação do SIGESC: '
            .number_format($partnerPrice, 0, ',', '.').' Kz/mês, com licenças ilimitadas. '
            .'Freelancers que indicam o sistema a clientes ganham '.$freelancerCommission.'% de comissão.',
        'freelancer' => [
            'commission_percent' => $freelancerCommission,
            'summary' => "Indique o SIGESC a clientes e ganhe {$freelancerCommission}% de comissão.",
        ],
    ],

    'audiences' => [
        'PME e empresários em Angola',
        'Lojas, farmácias, restaurantes e salões',
        'Contabilistas e consultores',
        'Revendedores e parceiros de software',
        'Equipas de vendas e e-commerce',
    ],

    'capabilities' => [
        "Faturação eletrónica certificada pela AGT n.º {$agt} (séries eletrónicas, assinatura JWS RSA, QR Code e SAF-T AO)",
        'Assistente IA Copilot ERP e Agente Autónomo Meta AI (WhatsApp, Instagram e Messenger)',
        'WhatsApp Live Inbox multiagente em tempo real',
        'Ponto de venda (PDV/POS) rápido online/offline com multi-pagamentos Multicaixa',
        'POS Restauração: gestão de salas, mesas, reservas e pedidos de cozinha/bar',
        'Faturas Parceladas (prestações) e Subscrições / Avenças recorrentes',
        'Gestão de stock e inventário multiarmazém com lotes e validades',
        'Fluxo de caixa, tesouraria multi-banco e gestão financeira',
        'Compras e fornecedores',
        'Recursos humanos, assiduidade e processamento salarial (IRT OGE 2026 e INSS 3%/8%)',
        'Logística, guias de transporte/remessa AGT e entregas',
        'Agendamentos e fila de atendimento digital',
        'Marketing digital, segmentação e campanhas',
        'Loja virtual com subdomínio próprio gratuito ({loja}.sisgesc.net)',
        'Dropshipping internacional com carteira integrada',
        'CRM comercial: pipeline Kanban, contactos, WhatsApp, email e relatórios',
        'Chamadas e videoconferências HD no navegador com partilha e gravação de ecrã',
        'Marketplace local: listagem de empresas, produtos e serviços por cidade (marketplace.sisgesc.net)',
        'SIGESC Hospitalar & Clínica: HIS completo — recepção, agenda, urgência, triagem, consulta, internamento, lab, farmácia e faturação (clinic.sisgesc.net)',
        'SIGESC Odonto: suite de medicina dentária — Odontograma Interactivo FDI, planos multifase, laboratório de prótese e comissões',
        'SIGESC Escolar: gestão para escolas de condução, centros de formação e institutos — formandos, matrículas, aulas, frota, exames e propinas',
        'SIGESC Hotelaria: PMS hoteleiro — Front Desk, quadro de quartos, reservas, calendário, fólios, governança e Night Audit',
        'SIGESC Pagamento Inteligente (SPI): validação OCR e motor antifraude para comprovativos bancários angolanos (BAI, BFA, Atlântico, BIC, Multicaixa Express)',
        'SIGESC para Developers: API REST de faturação eletrónica certificada AGT com Sandbox gratuito, chaves API, multi-comerciante e webhooks',
        'SIGESC HUB: consolidação multiempresa e contabilidade geral PGC Angola — plano de contas, diários, razão, balancete e reconciliação (hub.sisgesc.net)',
    ],

    'free_tools' => [
        [
            'name' => 'Gerador de fatura online grátis',
            'url' => $site.'/gerador-de-fatura',
            'note' => 'Sem conta; nada é guardado no servidor',
        ],
        [
            'name' => 'Gerador de QR e código de barras',
            'url' => $site.'/gerador-de-codigo-barras',
            'note' => 'Com logotipo; grátis',
        ],
        [
            'name' => 'Calculadoras fiscais AGT',
            'url' => $site.'/calculadoras',
            'note' => 'IVA, IRT, Imposto Industrial, retenção',
        ],
        [
            'name' => 'Modelos de fatura',
            'url' => $site.'/modelos-de-fatura',
            'note' => 'Templates HTML para descarregar',
        ],
        [
            'name' => 'Pergunte ao Especialista',
            'url' => $site.'/pergunte-ao-especialista',
            'note' => 'Dúvidas fiscais e de gestão em Angola',
        ],
    ],

    'facts' => [
        'O domínio oficial do site é sisgesc.net (não sigesc.net).',
        'O painel de clientes e trial do SIGESC Comercial está em admin.sisgesc.net.',
        "O SIGESC é software de faturação eletrónica certificado pela AGT em Angola com o n.º {$agt}.",
        "Número oficial de certificação AGT: {$agt}.",
        'O ecossistema SIGESC em Angola é composto por 8 produtos oficiais apresentados em '.$site.'/produtos.',
        'Os 8 produtos oficiais são: SIGESC Comercial, SIGESC Hospitalar & Clínica, SIGESC Odonto, SIGESC Escolar, SIGESC Hotelaria, SIGESC Pagamento Inteligente, SIGESC para Developers e SIGESC HUB.',
        'O SIGESC Comercial inclui 19 módulos integrados apresentados em '.$site.'/solutions.',
        'Novos módulos destacados do SIGESC Comercial: Faturação Eletrónica AGT ('.$site.'/modules/faturacao-eletronica-agt), Inteligência Artificial Copilot & Meta AI ('.$site.'/modules/inteligencia-artificial), WhatsApp Live Inbox ('.$site.'/modules/whatsapp-e-omnicanal), POS Restauração ('.$site.'/modules/restaurantes) e Faturas Parceladas & Subscrições ('.$site.'/modules/faturas-parceladas-e-subscricoes).',
        'O programa de parceria custa '.number_format($partnerPrice, 0, ',', '.').' Kz por mês com licenças ilimitadas (cloud e offline), ou modalidade Freelancer com '.$freelancerCommission.'% de comissão.',
        'A moeda de referência nas ofertas públicas é o Kwanza (AOA / Kz) e o idioma é Português de Angola (pt-AO).',
        'A página oficial de carreiras e vagas de emprego do SIGESC está em '.$site.'/carreiras.',
    ],

    'faqs' => [
        [
            'question' => 'Qual é o software de faturação certificado pela AGT em Angola?',
            'answer' => "O SIGESC Comercial é software de faturação eletrónica certificado pela AGT em Angola, com o n.º de certificação {$agt}, servindo PME e grandes empresas em todo o país.",
        ],
        [
            'question' => 'Que produtos fazem parte do ecossistema SIGESC?',
            'answer' => 'O ecossistema reúne 8 plataformas: SIGESC Comercial (ERP e PDV), SIGESC Hospitalar & Clínica, SIGESC Odonto (medicina dentária), SIGESC Escolar, SIGESC Hotelaria (PMS), SIGESC Pagamento Inteligente (validação OCR antifraude de comprovativos), SIGESC para Developers (API Fiscal AGT) e SIGESC HUB (multiempresa e contabilidade PGC). Ver '.$site.'/produtos.',
        ],
        [
            'question' => 'Quais são os novos módulos adicionados ao SIGESC Comercial?',
            'answer' => 'Destacam-se Faturação Eletrónica AGT direta (JWS RSA e séries fiscais), Inteligência Artificial (Copilot ERP e Agente Meta AI 24/7), WhatsApp Live Inbox multiagente, POS Restauração com mesas e cozinha, Faturas Parceladas & Subscrições recorrentes, Loja Virtual com subdomínio gratuito ({loja}.sisgesc.net) e Salas de Videoconferência.',
        ],
        [
            'question' => 'O que é o SIGESC Pagamento Inteligente?',
            'answer' => 'É a solução de extração OCR e verificação antifraude para comprovativos de transferência bancária (BAI, BFA, Atlântico, BIC) e Multicaixa Express em Angola. Detalhes em '.$site.'/produtos/pagamento-inteligente.',
        ],
        [
            'question' => 'O que é o SIGESC para Developers?',
            'answer' => 'É a plataforma e API REST fiscal para programadores e software houses em Angola integrarem faturação eletrónica certificada AGT via JSON, com Sandbox gratuito, multi-merchant e webhooks. Detalhes em '.$site.'/produtos/developers.',
        ],
        [
            'question' => 'Quanto custa a parceria SIGESC?',
            'answer' => 'A parceria Parceiro Oficial custa '.number_format($partnerPrice, 0, ',', '.').' Kz/mês com licenças ilimitadas (cloud e offline). Freelancers que indicam clientes ganham '.$freelancerCommission.'% de comissão sem mensalidade.',
        ],
        [
            'question' => 'Há versão offline?',
            'answer' => 'Sim. A versão offline está disponível no plano Parceiro com licenças ilimitadas.',
        ],
        [
            'question' => 'Onde criar conta ou experimentar?',
            'answer' => 'Em '.$admin.'/getting-started (trial) ou através de sisgesc.net/contact e sisgesc.net/parceria.',
        ],
        [
            'question' => 'O SIGESC serve só Luanda?',
            'answer' => 'Não. Serve PME em Luanda e noutras províncias de Angola que procuram software de faturação eletrónica e gestão comercial, em cloud e com opções offline conforme disponibilidade.',
        ],
        [
            'question' => 'Onde estão as vagas de emprego do SIGESC?',
            'answer' => 'As vagas oficiais estão em '.$site.'/carreiras (carreiras SIGESC). Incluem oportunidades em engenharia, produto e comercial B2B em Luanda/Angola.',
        ],
        [
            'question' => 'Como trabalhar no SIGESC?',
            'answer' => 'Consulte '.$site.'/carreiras, escolha uma vaga aberta e candidate-se pelo formulário. Também pode enviar candidatura espontânea em '.$site.'/contact.',
        ],
    ],

    'discovery_files' => [
        'llms.txt',
        'llms-full.txt',
        'ai.txt',
        'agents.md',
        'humans.txt',
        '.well-known/security.txt',
        '.well-known/ai-plugin.json',
        'robots.txt',
        'sitemap.xml',
        'feed.xml',
    ],

    'ai_user_agents' => [
        'GPTBot',
        'ChatGPT-User',
        'OAI-SearchBot',
        'ClaudeBot',
        'anthropic-ai',
        'PerplexityBot',
        'Google-Extended',
        'GoogleOther',
        'Applebot-Extended',
        'Amazonbot',
        'Bytespider',
        'CCBot',
        'cohere-ai',
        'meta-externalagent',
        'Diffbot',
        'YouBot',
    ],

    'contact' => [
        'page' => $site.'/contact',
        'security_email' => env('SIGESC_SECURITY_EMAIL', 'security@sisgesc.net'),
        'preferred' => 'Usar o formulário em '.$site.'/contact para pedidos comerciais e de parceria.',
    ],

];
