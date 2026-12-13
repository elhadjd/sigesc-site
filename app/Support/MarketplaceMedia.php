<?php

namespace App\Support;

class MarketplaceMedia
{
    public static function all(): array
    {
        return [
            [
                'key' => 'vitrine',
                'src' => '/img/comercial/marketplace.png',
                'title' => 'Vitrine e Catálogo no Marketplace SIGESC',
                'alt' => 'Produtos e serviços publicados no Marketplace SIGESC em Angola',
                'summary' => 'Exponha produtos e serviços da sua empresa por província e cidade para milhares de compradores.',
            ],
            [
                'key' => 'gestao',
                'src' => '/img/comercial/marketplace-gestao.png',
                'title' => 'Gestão de Encomendas e Publicações do Marketplace',
                'alt' => 'Painel de gestão de produtos e encomendas do Marketplace dentro do SIGESC Comercial',
                'summary' => 'Sincronize preços e stock com o armazém central e fature encomendas com certificação AGT.',
            ],
            [
                'key' => 'loja',
                'src' => '/img/comercial/loja-virtual.png',
                'title' => 'Ligação Direta à Loja Virtual ({loja}.sisgesc.net)',
                'alt' => 'Integração entre Marketplace e Loja Virtual própria no SIGESC Comercial',
                'summary' => 'Combine o alcance do Marketplace público com a sua própria loja online exclusiva.',
            ],
        ];
    }

    public static function heroSrc(): ?string
    {
        return '/img/comercial/marketplace.png';
    }
}
