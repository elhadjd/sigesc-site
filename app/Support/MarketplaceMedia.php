<?php

namespace App\Support;

class MarketplaceMedia
{
    public const HERO_SRC = '/img/comercial/marketplace-sigesc-vitrine-empresas-produtos-angola.png';

    public static function all(): array
    {
        return [
            [
                'key' => 'vitrine',
                'src' => self::HERO_SRC,
                'title' => 'Vitrine Pública no Marketplace SIGESC',
                'alt' => 'Vitrine de empresas, produtos e serviços no Marketplace SIGESC integrado ao software comercial em Angola',
                'summary' => 'Exponha produtos e serviços da sua empresa por província e cidade para milhares de compradores em marketplace.sisgesc.net.',
            ],
            [
                'key' => 'hub',
                'src' => '/img/comercial/ecommerce-marketplace-hub-gestao-lojas-online-sigesc.png',
                'title' => 'SIGESC Commerce OS — Marketplace & Storefront Hub',
                'alt' => 'Painel SIGESC Commerce OS Marketplace Hub para gestão unificada de lojas online, contactos e faturação',
                'summary' => 'Controle lojas online, domínios, chaves API, contactos recebidos e publicação de produtos num fluxo unificado.',
            ],
            [
                'key' => 'links-encomenda',
                'src' => '/img/comercial/loja-virtual-links-encomenda-subdominio-qrcode-sigesc.png',
                'title' => 'Links Públicos de Encomenda, Marcações & QR Code',
                'alt' => 'Links públicos de encomenda e loja virtual com subdomínio próprio e QR Code no SIGESC Comercial',
                'summary' => 'Partilhe links diretos de loja online e agendamentos com contadores de visitas em tempo real e código QR para balcão e redes sociais.',
            ],
        ];
    }

    public static function heroSrc(): ?string
    {
        return self::HERO_SRC;
    }
}
