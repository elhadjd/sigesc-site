<?php

namespace App\Support;

/**
 * Capturas reais do SIGESC para Developers em public/img/produtos/developers.
 */
class DevelopersMedia
{
    /**
     * @var list<array{key: string, file: string, title: string, alt: string, summary: string}>
     */
    protected static array $catalog = [
        [
            'key' => 'dashboard',
            'file' => 'dashboard.png',
            'title' => 'Consola do Programador (Sandbox & Produção)',
            'alt' => 'Painel do programador SIGESC para Developers com métricas de pedidos API, comerciantes e faturas AGT',
            'summary' => 'Controle aplicações, volume diário de chamadas REST, comerciantes ativos e saúde da ligação fiscal AGT.',
        ],
        [
            'key' => 'portal',
            'file' => 'portal.png',
            'title' => 'Infraestrutura Fiscal para Software Houses em Angola',
            'alt' => 'Portal SIGESC para Developers — API de faturação eletrónica certificada em Angola',
            'summary' => 'Integre faturação eletrónica certificada AGT no seu próprio ERP, POS, SaaS ou marketplace em poucos dias.',
        ],
        [
            'key' => 'facturas',
            'file' => 'facturas.png',
            'title' => 'Emissão Programática de Documentos Fiscais AGT',
            'alt' => 'Lista de faturas eletrónicas FT e FR emitidas via API REST no SIGESC para Developers',
            'summary' => 'Emita FT, FR, RC, NC e ND via JSON com assinatura JWS RSA, encadeamento criptográfico, QR Code e referência AGT.',
        ],
        [
            'key' => 'comerciantes',
            'file' => 'comerciantes.png',
            'title' => 'Gestão Multi-Tenant de Comerciantes e NIFs',
            'alt' => 'Gestão de empresas comerciantes e respetivos NIFs angolanos na consola SIGESC Developers',
            'summary' => ' Faça onboarding de dezenas ou centenas de clientes empresariais (NIFs) sob a mesma aplicação SaaS.',
        ],
        [
            'key' => 'explorador',
            'file' => 'explorador.png',
            'title' => 'Explorador Interactivo de Endpoints REST',
            'alt' => 'Explorador de API interactivo na consola SIGESC para Developers',
            'summary' => 'Teste chamadas POST/GET diretamente no navegador com payloads reais, cabeçalhos de idempotência e resposta JSON.',
        ],
        [
            'key' => 'chaves-api',
            'file' => 'chaves-api.png',
            'title' => 'Chaves de API Isoladas (Sandbox e Produção)',
            'alt' => 'Gestão de chaves API sk_test e sk_live com permissões granulares no SIGESC Developers',
            'summary' => 'Credenciais seguras com rotação imediata, hash criptográfico e separação estrita entre Sandbox e Produção.',
        ],
        [
            'key' => 'webhooks',
            'file' => 'webhooks.png',
            'title' => 'Webhooks Assinados com Retentativa Automática',
            'alt' => 'Configuração de endpoints Webhook para eventos fiscais AGT no SIGESC Developers',
            'summary' => 'Receba eventos em tempo real (invoice.accepted, invoice.rejected, series.authorized) assinados via HMAC.',
        ],
        [
            'key' => 'logs',
            'file' => 'logs.png',
            'title' => 'Registos de API e Telemetria de Latência',
            'alt' => 'Logs detalhados de chamadas HTTP à API Fiscal no SIGESC para Developers',
            'summary' => 'Inspeção completa de códigos HTTP, latência em milissegundos, request IDs e diagnóstico de erros de validação.',
        ],
        [
            'key' => 'sandbox',
            'file' => 'sandbox.png',
            'title' => 'Cenários de Simulação Fiscal Sandbox',
            'alt' => 'Simulador de cenários fiscais AGT em ambiente Sandbox no SIGESC para Developers',
            'summary' => 'Valide aceitação, rejeição fiscal, timeout e contingência da AGT antes de submeter a aprovação para produção.',
        ],
        [
            'key' => 'docs',
            'file' => 'docs.png',
            'title' => 'Documentação Técnica e Guias Quickstart',
            'alt' => 'Documentação técnica da API de faturação eletrónica SIGESC para Developers',
            'summary' => 'Guias passo a passo de autenticação, idempotência, séries fiscais, notas de crédito, limites e SDKs.',
        ],
    ];

    /**
     * @return list<array{key: string, src: string, title: string, alt: string, summary: string}>
     */
    public static function all(): array
    {
        $dir = public_path('img/produtos/developers');
        $items = [];

        foreach (self::$catalog as $item) {
            $path = $dir.DIRECTORY_SEPARATOR.$item['file'];
            if (! is_file($path)) {
                continue;
            }

            $items[] = [
                'key' => $item['key'],
                'src' => '/img/produtos/developers/'.$item['file'],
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
