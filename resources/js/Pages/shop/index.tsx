import React from 'react';
import { Link } from '@inertiajs/react';
import { FaWhatsapp } from 'react-icons/fa';
import {
    FiArrowRight,
    FiCheck,
    FiCpu,
    FiMonitor,
    FiPrinter,
    FiSmartphone,
} from 'react-icons/fi';
import FooterComponent from '@/Components/home/Footer';
import { HeaderComponent } from '@/Components/home/Header';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import { buildContextualWhatsAppUrl } from '@/services/analytics';
import { SIGESC_AGT_CERT_NUMBER } from '@/services/public/domains';
import { User } from '@/types';


const POS_HARDWARE_CATEGORIES = [
    {
        icon: <FiPrinter className="h-6 w-6" />,
        category: 'Impressão Fiscal & Talões',
        name: 'Impressoras Térmicas 80mm e 58mm (USB / LAN / Bluetooth)',
        description:
            'Emissão instantânea de talões e faturas-recibo com QR Code oficial da AGT, corte automático de papel e abertura direta de gaveta RJ11.',
        specs: [
            'Compatível com impressão ESC/POS direta do PDV SIGESC',
            'Nitidez garantida para leitura do QR Code fiscal AGT',
            'Suporte para impressoras de balcão e impressoras de cozinha/bar',
        ],
    },
    {
        icon: <FiMonitor className="h-6 w-6" />,
        category: 'Terminais de Balcão & Restauração',
        name: 'Terminais POS Touch All-in-One (Windows & Android)',
        description:
            'Ecrãs táteis capacitivos de alta durabilidade para supermercados, farmácias, lojas de retalho, restaurantes e receções hoteleiras.',
        specs: [
            'Operação fluida em modo online e modo offline com sincronização',
            'Opção de segundo visor para o cliente acompanhar o total em Kwanzas',
            'Estrutura robusta preparada para operação contínua em Angola',
        ],
    },
    {
        icon: <FiCpu className="h-6 w-6" />,
        category: 'Leitura Ótica & Inventário',
        name: 'Leitores de Código de Barras 1D / 2D & Colectores de Stock',
        description:
            'Leitores laser e imager 2D (com fio ou sem fios) para registo ultrarrápido de artigos EAN-13, lotes farmacêuticos e inventários multiarmazém.',
        specs: [
            'Reconhecimento imediato no PDV e no módulo de Stock SIGESC',
            'Compatível com etiquetas geradas pelo Gerador SIGESC',
            'Modelos de mão e de bancada omnidirecionais para supermercados',
        ],
    },
    {
        icon: <FiSmartphone className="h-6 w-6" />,
        category: 'Mobilidade & Segurança de Caixa',
        name: 'Gavetas Metálicas RJ11, Balanças & Terminais Móveis',
        description:
            'Complementos essenciais para fecho rigoroso de turno, atendimento de mesas na esplanada e pesagem no retalho alimentar.',
        specs: [
            'Gavetas metálicas reforçadas com abertura automática ao emitir fatura',
            'Tablets e terminais portáteis para pedidos de mesa na restauração',
            'Configuração e teste assistido pela equipa técnica SIGESC em Luanda',
        ],
    },
];

export default function StorePage(props: {
    auth: { user: User };
    local?: string;
    seo?: SeoPayload;
}) {
    const whatsappQuoteUrl = buildContextualWhatsAppUrl(
        'Olá equipa SIGESC! Vim da página de Equipamentos POS em sisgesc.net e gostaria de pedir cotação de hardware compatível para a minha empresa.'
    );

    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={props.seo}
                    fallbackTitle="Equipamentos POS & Hardware Compatível | SIGESC Angola"
                    fallbackDescription="Impressoras térmicas 80mm, terminais POS touch, leitores de código de barras e gavetas de dinheiro homologados para o PDV SIGESC em Angola."
                />
                <HeaderComponent auth={props.auth} />

                <main className="bg-[#f4f7fa]">
                    <section className="bg-[#072030] py-16 text-white sm:py-24">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                                Hardware Homologado · PDV & Restauração · AGT {SIGESC_AGT_CERT_NUMBER}
                            </p>
                            <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                                Equipamentos POS prontos para operar com o SIGESC em Angola
                            </h1>
                            <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                                Fornecemos e configuramos kits completos de Ponto de Venda — impressoras térmicas com QR Code AGT, terminais táteis, leitores 1D/2D e gavetas — dimensionados para a sua loja, farmácia ou restaurante.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3.5">
                                <Link
                                    href="/contact?intent=hardware&product=comercial"
                                    className="inline-flex items-center gap-2 rounded-md bg-[#00a5cf] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0090b5]"
                                >
                                    <span>Pedir cotação de Kit POS</span>
                                    <FiArrowRight className="h-4 w-4" />
                                </Link>
                                <a
                                    href={whatsappQuoteUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                                >
                                    <FaWhatsapp className="h-4 w-4" />
                                    <span>Consultar stock no WhatsApp</span>
                                </a>
                            </div>
                        </div>
                    </section>

                    <section className="py-16 sm:py-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="grid gap-8 md:grid-cols-2">
                                {POS_HARDWARE_CATEGORIES.map((item) => (
                                    <article
                                        key={item.name}
                                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-slate-300 hover:shadow-md sm:p-8"
                                    >
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#072030] text-[#7dd3fc]">
                                                    {item.icon}
                                                </span>
                                                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284c7]">
                                                    {item.category}
                                                </span>
                                            </div>
                                            <h2 className="mt-4 font-serif text-2xl font-semibold text-slate-900">
                                                {item.name}
                                            </h2>
                                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                                                {item.description}
                                            </p>

                                            <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700">
                                                {item.specs.map((spec) => (
                                                    <li key={spec} className="flex items-start gap-2.5">
                                                        <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00a5cf]" />
                                                        <span>{spec}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="mt-7 pt-2">
                                            <Link
                                                href="/contact?intent=hardware&product=comercial"
                                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:text-[#00a5cf]"
                                            >
                                                <span>Solicitar proposta em Kwanzas</span>
                                                <FiArrowRight className="h-4 w-4" />
                                            </Link>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>
                </main>

                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
