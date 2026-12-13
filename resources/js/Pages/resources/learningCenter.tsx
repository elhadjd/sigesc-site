import React from 'react';
import { Link } from '@inertiajs/react';
import FooterComponent from '@/Components/home/Footer';
import { HeaderComponent } from '@/Components/home/Header';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import { User } from '@/types';

const LEARNING_GUIDES = [
    {
        title: 'Como configurar e operar o Ponto de Venda (PDV) no SIGESC',
        description:
            'Guia prático para vendas rápidas de balcão, modo offline e modo Restauração.',
        link: '/modules/ponto-de-venda',
        external: false,
        cta: 'Ler guia do PDV →',
    },
    {
        title: 'Faturação Eletrónica Certificada pela AGT (FE/323/AGT/2026)',
        description:
            'Como registar séries fiscais eletrónicas, validar NIFs e exportar o ficheiro SAF-T (AO).',
        link: '/modules/faturacao-eletronica-agt',
        external: false,
        cta: 'Explorar guia fiscal →',
    },
    {
        title: 'Calculadoras Fiscais Angola (IVA 14%, IRT OGE 2026 e Retenção)',
        description:
            'Simule impostos angolanos gratuitamente com base na legislação em vigor.',
        link: '/calculadoras',
        external: false,
        cta: 'Abrir calculadoras →',
    },
    {
        title: 'Vídeo de Introdução ao Ecossistema SIGESC',
        description:
            'Apresentação em vídeo para novos utilizadores e equipas comerciais em Angola.',
        link: 'https://www.youtube.com/watch?v=pwB3Reib6u0',
        external: true,
        cta: 'Assistir vídeo →',
    },
];

export default function LearningCenter(props: {
    auth: { user: User };
    local?: string;
    seo?: SeoPayload;
}) {
    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={props.seo}
                    fallbackTitle="Centro de Aprendizagem | SIGESC Angola"
                    fallbackDescription="Guias práticos e materiais formativos para operar o SIGESC Comercial, PDV e Faturação Eletrónica AGT em Angola."
                />
                <HeaderComponent auth={props.auth} />
                <main className="bg-[#f4f7fa] py-14 sm:py-20">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <h1 className="font-serif text-3xl font-semibold text-[#072030] sm:text-4xl">
                            Centro de Aprendizagem SIGESC
                        </h1>
                        <p className="mt-2 max-w-2xl text-base text-slate-600">
                            Materiais e guias rápidos para tirar o máximo partido do seu software de gestão em Angola.
                        </p>
                        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                            {LEARNING_GUIDES.map((item) => (
                                <article
                                    key={item.title}
                                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md"
                                >
                                    <div>
                                        <h2 className="font-serif text-xl font-semibold text-slate-900">
                                            {item.title}
                                        </h2>
                                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                            {item.description}
                                        </p>
                                    </div>
                                    <div className="mt-5">
                                        {item.external ? (
                                            <a
                                                href={item.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm font-semibold text-[#00a5cf] hover:underline"
                                            >
                                                {item.cta}
                                            </a>
                                        ) : (
                                            <Link
                                                href={item.link}
                                                className="text-sm font-semibold text-[#00a5cf] hover:underline"
                                            >
                                                {item.cta}
                                            </Link>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </main>
                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
