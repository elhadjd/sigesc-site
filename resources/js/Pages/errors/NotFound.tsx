import React from 'react';
import { Link } from '@inertiajs/react';
import { FiArrowRight } from 'react-icons/fi';
import { HeaderComponent } from '@/Components/home/Header';
import FooterComponent from '@/Components/home/Footer';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';

export default function NotFoundPage({
    auth,
    seo,
}: {
    auth?: any;
    seo?: SeoPayload;
}) {
    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={
                        seo || {
                            title: 'Página não encontrada (404) | SIGESC Angola',
                            description:
                                'A página solicitada não foi encontrada no portal oficial do SIGESC.',
                            robots: 'noindex,nofollow',
                        }
                    }
                />
                <HeaderComponent auth={auth} />

                <main className="bg-[#072030] py-24 text-white sm:py-32">
                    <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                        <p className="font-mono text-sm font-bold uppercase tracking-[0.22em] text-[#7dd3fc]">
                            Erro 404 · Página não encontrada
                        </p>
                        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                            O endereço que procura não está disponível
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                            Pode ter sido movido durante a modernização do portal oficial do SIGESC. Utilize os atalhos abaixo para continuar a explorar os nossos produtos e soluções em Angola.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 rounded-md bg-[#00a5cf] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0090b5]"
                            >
                                <span>Voltar ao Início</span>
                                <FiArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href="/produtos"
                                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                <span>Conhecer os 8 Produtos</span>
                            </Link>
                            <Link
                                href="/solutions"
                                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                <span>Ver 19 Módulos</span>
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                <span>Contactar Equipa</span>
                            </Link>
                        </div>
                    </div>
                </main>

                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
