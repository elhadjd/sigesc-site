<?php

namespace App\Http\Controllers\public;

use App\Http\Controllers\Controller;
use App\Services\Seo\PublicPageContent;
use App\Services\Seo\SeoBuilder;
use Illuminate\Http\Request;

class ProductsController extends Controller
{
    public function __construct(
        protected SeoBuilder $seo,
        protected PublicPageContent $content
    ) {}

    public function index(Request $request)
    {
        $products = $this->content->productsCatalog();

        return $this->renderPublicPage(
            $request,
            'produtos/index',
            [
                'seo' => $this->seo->forProducts(),
                'prerender' => $this->content->products(),
                'products' => $products,
            ],
            'seo.produtos',
            [
                'products' => $products,
            ]
        );
    }

    public function comercial(Request $request)
    {
        return $this->renderProduct($request, 'comercial');
    }

    public function hospitalar(Request $request)
    {
        return $this->renderProduct($request, 'hospitalar');
    }

    public function clinica(Request $request)
    {
        $qs = $request->getQueryString();

        return redirect('/produtos/hospitalar'.($qs ? '?'.$qs : ''), 301);
    }

    public function odonto(Request $request)
    {
        return $this->renderProduct($request, 'odonto');
    }

    public function escolar(Request $request)
    {
        return $this->renderProduct($request, 'escolar');
    }

    public function hotelaria(Request $request)
    {
        return $this->renderProduct($request, 'hotelaria');
    }

    public function hotel(Request $request)
    {
        $qs = $request->getQueryString();

        return redirect('/produtos/hotelaria'.($qs ? '?'.$qs : ''), 301);
    }

    public function pagamentoInteligente(Request $request)
    {
        return $this->renderProduct($request, 'pagamento-inteligente');
    }

    public function developers(Request $request)
    {
        return $this->renderProduct($request, 'developers');
    }

    public function hub(Request $request)
    {
        return $this->renderProduct($request, 'hub');
    }

    protected function renderProduct(Request $request, string $slug)
    {
        $product = $this->content->ecosystemProduct($slug);
        $catalog = $this->content->productsCatalog();

        return $this->renderPublicPage(
            $request,
            "produtos/{$slug}",
            [
                'seo' => $this->seo->forEcosystemProduct($slug),
                'prerender' => $this->content->ecosystemProductPrerender($slug),
                'product' => $product,
                'siblingProducts' => array_values(array_filter(
                    $catalog,
                    fn (array $item) => ($item['slug'] ?? '') !== $slug
                )),
            ],
            'seo.product',
            [
                'product' => $product,
                'screenshots' => $product['screenshots'],
            ]
        );
    }
}
