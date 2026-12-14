<?php

namespace App\Http\Controllers\shop;

use App\Http\Controllers\Controller;
use App\Models\book;
use App\Services\Seo\SeoBuilder;
use Illuminate\Http\Request;

class shopController extends Controller
{
    public function __construct(
        protected SeoBuilder $seo
    ) {}

    public function index(Request $request, $page = null)
    {
        if ($page === 'index') {
            $qs = $request->getQueryString();

            return redirect('/shop'.($qs ? '?'.$qs : ''), 301);
        }

        abort_unless($page === null, 404);

        $seo = $this->seo->forShop(null);
        $prerender = [
            'kicker' => 'Equipamentos POS & Hardware Fiscal',
            'headline' => 'Equipamentos POS compatíveis com o SIGESC em Angola',
            'lead' => 'Impressoras térmicas de 80mm/58mm, leitores de código de barras 1D/2D, terminais touch para restauração e gavetas de dinheiro testados com o PDV SIGESC.',
            'links' => [
                ['href' => url('/modules/ponto-de-venda'), 'label' => 'Conhecer PDV SIGESC'],
                ['href' => url('/modules/restaurantes'), 'label' => 'POS Restauração'],
                ['href' => url('/contact?intent=hardware'), 'label' => 'Pedir cotação de equipamentos'],
            ],
        ];

        return $this->renderPublicPage($request, 'shop/index', [
            'local' => app()->getLocale(),
            'seo' => $seo,
            'prerender' => $prerender,
        ]);
    }

    public function audioBooksPage()
    {
        return redirect('/shop', 301);
    }

    public function downloadAudioBooks(book $book)
    {
        $filePath = storage_path("app/public/videos/{$book->url_download}");

        if (! file_exists($filePath)) {
            abort(404);
        }

        $book->downloads()->create([
            'ip_client' => request()->ip(),
        ]);

        return response()->download($filePath);
    }
}
