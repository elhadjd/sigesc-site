<?php

namespace App\Http\Controllers\public;

use App\Http\Controllers\Controller;
use App\Services\Seo\SeoBuilder;
use Illuminate\Http\Request;

class paymentsController extends Controller
{
    public function __construct(
        protected SeoBuilder $seo
    ) {}

    public function index(Request $request, $fiscalIdentification = null, $email = null)
    {
        $seo = $this->seo->forPage([
            'title' => 'Renovação e Pagamento de Subscrição | SIGESC Angola',
            'description' => 'Renove ou regularize a subscrição da sua empresa no SIGESC por Transferência Bancária (IBAN), Multicaixa ou diretamente no painel administrativo.',
            'path' => '/payments',
            'robots' => 'noindex,nofollow',
        ]);

        return $this->renderPublicPage($request, 'payments/index', [
            'fiscalIdentification' => $fiscalIdentification,
            'email' => $email,
            'seo' => $seo,
            'prerender' => [
                'kicker' => 'Faturação & Subscrições',
                'headline' => 'Renovação de Subscrição SIGESC',
                'lead' => 'Aceda ao painel administrativo oficial da sua empresa ou fale com a equipa comercial para pagamento via IBAN / Multicaixa.',
                'links' => [
                    ['href' => config('sigesc.admin_login_url', 'https://admin.sisgesc.net/auth/login'), 'label' => 'Entrar no painel SIGESC'],
                    ['href' => url('/prices'), 'label' => 'Ver planos'],
                    ['href' => url('/contact?intent=pricing'), 'label' => 'Falar com faturação'],
                ],
            ],
        ]);
    }
}
