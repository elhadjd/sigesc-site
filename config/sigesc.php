<?php

/**
 * Domínios oficiais SIGESC.
 * Site público / marketing: sisgesc.net (nunca "sigesc.net").
 * Painel / trial / clientes: admin.sisgesc.net
 */
return [

    'site_host' => 'sisgesc.net',

    // Canonical público sem www (www.sisgesc.net pode não resolver / redirecionar mal).
    'site_url' => rtrim(env('SIGESC_SITE_URL', 'https://sisgesc.net'), '/'),

    'admin_url' => rtrim(env('SIGESC_ADMIN_URL', 'https://admin.sisgesc.net'), '/'),

    'marketplace_url' => rtrim(env('SIGESC_MARKETPLACE_URL', 'https://marketplace.sisgesc.net'), '/'),

    'marketplace_home_url' => rtrim(env('SIGESC_MARKETPLACE_URL', 'https://marketplace.sisgesc.net'), '/').'/marketplace',

    'clinic_url' => rtrim(env('SIGESC_CLINIC_URL', 'https://clinic.sisgesc.net'), '/'),

    'odonto_url' => rtrim(env('SIGESC_ODONTO_URL', 'https://clinic.sisgesc.net'), '/'),

    'escolar_url' => rtrim(env('SIGESC_ESCOLAR_URL', 'https://escolar.sisgesc.net'), '/'),

    'hotelaria_url' => rtrim(env('SIGESC_HOTELARIA_URL', 'https://hotel.sisgesc.net'), '/'),

    'pagamento_url' => rtrim(env('SIGESC_PAGAMENTO_URL', 'https://spi.sisgesc.net'), '/'),

    'developers_url' => rtrim(env('SIGESC_DEVELOPERS_URL', 'https://developers.sisgesc.net'), '/'),

    'hub_url' => rtrim(env('SIGESC_HUB_URL', 'https://hub.sisgesc.net'), '/'),

    'whatsapp' => [
        'digits' => preg_replace('/\D+/', '', (string) env('SIGESC_WHATSAPP', '244929147445')) ?: '244929147445',
        'display' => env('SIGESC_WHATSAPP_DISPLAY', '+244 929 147 445'),
    ],

    'getting_started_url' => rtrim(env('SIGESC_ADMIN_URL', 'https://admin.sisgesc.net'), '/').'/getting-started',

    'admin_login_url' => rtrim(env('SIGESC_ADMIN_URL', 'https://admin.sisgesc.net'), '/').'/auth/login',

    'logo_url' => rtrim(env('SIGESC_ADMIN_URL', 'https://admin.sisgesc.net'), '/').'/logo.png',

    'favicon_url' => rtrim(env('SIGESC_ADMIN_URL', 'https://admin.sisgesc.net'), '/').'/favicon.ico',

    'social_og_image' => rtrim(env('SIGESC_SITE_URL', 'https://sisgesc.net'), '/').'/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png',

    /*
    |--------------------------------------------------------------------------
    | Analytics, Search Console & Conversão (sem IDs fictícios)
    |--------------------------------------------------------------------------
    */
    'analytics' => [
        'ga4_id' => env('SIGESC_GA4_MEASUREMENT_ID', 'G-C4R6W7PSK6'),
        'google_site_verification' => env('GOOGLE_SITE_VERIFICATION'),
        'meta_pixel_id' => env('META_PIXEL_ID'),
        'meta_capi_access_token' => env('META_CAPI_ACCESS_TOKEN'),
        'meta_capi_test_event_code' => env('META_CAPI_TEST_EVENT_CODE'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Captura de Leads & Integração Opcional com CRM SIGESC
    |--------------------------------------------------------------------------
    */
    'crm' => [
        'notify_email' => env('SIGESC_LEAD_NOTIFY_EMAIL', env('SIGESC_CHAT_NOTIFY_EMAIL', 'comercial.sigesc@gmail.com')),
        'webhook_url' => env('SIGESC_CRM_LEAD_WEBHOOK_URL'),
        'api_token' => env('SIGESC_CRM_API_TOKEN'),
        'webhook_secret' => env('SIGESC_CRM_WEBHOOK_SECRET'),
        'payload_driver' => env('SIGESC_CRM_PAYLOAD_DRIVER', 'webhook'), // 'webhook' | 'site_contacts'
        'timeout' => (int) env('SIGESC_CRM_TIMEOUT', 10),
    ],

    /*
    |--------------------------------------------------------------------------
    | Certificação AGT (faturação eletrónica)
    |--------------------------------------------------------------------------
    */
    'agt_certification' => [
        'number' => env('SIGESC_AGT_CERT_NUMBER', 'FE/323/AGT/2026'),
        'label' => env('SIGESC_AGT_CERT_LABEL', 'Software certificado AGT'),
        'authority' => 'AGT',
        'year' => 2026,
    ],

    /*
    |--------------------------------------------------------------------------
    | Programa de Parceria
    |--------------------------------------------------------------------------
    | - Partner: mensalidade com licenças ilimitadas
    | - Freelancer: indicação de clientes com comissão
    */
    'partnership' => [
        'monthly_price' => (int) env('SIGESC_PARTNER_MONTHLY_PRICE', 40000),
        'currency' => 'AOA',
        'currency_label' => 'Kz',
        'billing_period' => 'P1M',
        'offline_licenses_limited' => false,
        'offline_licenses_note' => 'Licenças ilimitadas para a versão offline e cloud',
        'contact_path' => '/contact',
        'register_path' => '/auth/register',
        'freelancer' => [
            'enabled' => true,
            'commission_percent' => (int) env('SIGESC_FREELANCER_COMMISSION', 30),
            'label' => 'Freelancer',
            'summary' => 'Indique o SIGESC a clientes e ganhe comissão sobre as vendas fechadas.',
        ],
    ],

];
