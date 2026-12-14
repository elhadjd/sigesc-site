import React, { useMemo, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    FiArrowRight,
    FiArrowUpRight,
    FiCheck,
    FiSearch,
} from 'react-icons/fi';
import FooterComponent from '@/Components/home/Footer';
import { HeaderComponent } from '@/Components/home/Header';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import {
    ecosystemProducts,
    features,
    SigescFeatureItem,
} from '@/services/public/veriables';
import {
    SIGESC_AGT_CERT_NUMBER,
    SIGESC_GETTING_STARTED_URL,
} from '@/services/public/domains';

const CATEGORY_TABS = [
    { id: 'all', label: 'Todos os Módulos (21)' },
    { id: 'new', label: 'Novos & Destaques (7)' },
    { id: 'Fiscal & Faturação', label: 'Fiscal, Faturação & Contratos' },
    { id: 'Vendas & POS', label: 'Vendas & POS' },
    { id: 'IA & Omnicanal', label: 'WhatsApp, IA & Telefonia' },
    { id: 'Stock & Operações', label: 'Stock & Compras' },
    { id: 'E-Commerce & Expansão', label: 'E-Commerce & Marketplace' },
    { id: 'Finanças & Capital Humano', label: 'Tesouraria, RH & Relatórios' },
];

function ModuleCard({ item }: { item: SigescFeatureItem }) {
    const Icon = item.icon;
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md">
            <Link
                href={item.href}
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100"
            >
                <img
                    src={item.image}
                    alt={item.imageAlt || `SIGESC Comercial — ${item.name}`}
                    title={`SIGESC Comercial — ${item.name}`}
                    width={1440}
                    height={900}
                    decoding="async"
                    loading="lazy"
                    className="h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.015]"
                />
                {item.isNew && (
                    <span className="absolute top-3 left-3 rounded bg-[#072235] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#7dd3fc] shadow-sm">
                        Novo
                    </span>
                )}
            </Link>

            <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0284c7]">
                        {item.category}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-[#072235]">
                        <Icon className="h-4 w-4" />
                    </span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900 group-hover:text-[#0284c7]">
                    <Link href={item.href}>{item.name}</Link>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                </p>

                <ul className="mt-4 flex-1 space-y-2 border-t border-slate-100 pt-4">
                    {item.highlights.map((bullet) => (
                        <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                        >
                            <FiCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284c7]" />
                            <span>{bullet}</span>
                        </li>
                    ))}
                </ul>

                <div className="mt-6 pt-1">
                    <Link
                        href={item.href}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#072235] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0c324d] sm:text-sm"
                    >
                        <span>Explorar módulo</span>
                        <FiArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default function SolutionsPage() {
    const { props } = usePage<{ auth: any; seo?: SeoPayload }>();
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredModules = useMemo(() => {
        const q = searchTerm.trim().toLowerCase();
        return features.filter((item) => {
            const matchCat =
                activeCategory === 'all'
                    ? true
                    : activeCategory === 'new'
                      ? Boolean(item.isNew)
                      : item.category === activeCategory;
            const matchSearch =
                !q ||
                item.name.toLowerCase().includes(q) ||
                item.desc.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q) ||
                item.highlights.some((h) => h.toLowerCase().includes(q));
            return matchCat && matchSearch;
        });
    }, [activeCategory, searchTerm]);

    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={props.seo}
                    fallbackTitle={`Soluções e Módulos SIGESC | Faturação Eletrónica AGT ${SIGESC_AGT_CERT_NUMBER}, IA, PDV & WhatsApp`}
                    fallbackDescription="Explore os 21 módulos integrados do SIGESC Comercial em Angola: Faturação Eletrónica AGT, IA Copilot, WhatsApp Live Inbox, PDV, Restauração, Stock, RH e Loja Virtual."
                />
                <HeaderComponent auth={props.auth} />

                <main className="bg-white text-[#0c1f2c] antialiased">
                    {/* Hero */}
                    <section className="bg-[#072235] pt-24 pb-16 text-white sm:pt-28 sm:pb-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="max-w-3xl">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                                    SIGESC Comercial · Certificação AGT {SIGESC_AGT_CERT_NUMBER}
                                </p>
                                <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-5xl">
                                    21 módulos nativos para gerir cada área da sua empresa num só sistema
                                </h1>
                                <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
                                    Ative apenas o que precisa hoje e acrescente novos módulos à medida que cresce — da Faturação Eletrónica AGT e Ponto de Venda ao Assistente IA Copilot, WhatsApp Live Inbox, Restauração, RH (IRT/INSS) e Loja Virtual.
                                </p>
                            </div>

                            {/* Search & Quick CTA */}
                            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="relative w-full max-w-md">
                                    <FiSearch className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <input
                                        id="solutions-search-input"
                                        type="search"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Pesquisar módulo (ex.: AGT, IA, WhatsApp, Restaurante, IRT...)"
                                        className="w-full rounded-md border border-white/20 bg-white/10 py-2.5 pr-4 pl-10 text-sm text-white placeholder-white/55 focus:border-[#7dd3fc] focus:bg-white/15 focus:outline-none"
                                    />
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <a
                                        href={SIGESC_GETTING_STARTED_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-md bg-[#0284c7] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0369a1]"
                                    >
                                        <span>Começar avaliação gratuita</span>
                                        <FiArrowUpRight className="h-4 w-4" />
                                    </a>
                                    <Link
                                        href="/produtos"
                                        className="inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                                    >
                                        <span>Ver outros produtos SIGESC</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Category Filter & Modules Grid */}
                    <section className="bg-[#f3f7fa] py-14 sm:py-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="flex flex-wrap gap-2">
                                {CATEGORY_TABS.map((tab) => {
                                    const active = activeCategory === tab.id;
                                    return (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            onClick={() => setActiveCategory(tab.id)}
                                            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                                                active
                                                    ? 'bg-[#072235] text-white shadow-sm'
                                                    : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950'
                                            }`}
                                        >
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </div>

                            {filteredModules.length === 0 ? (
                                <div className="mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center">
                                    <p className="font-serif text-xl font-semibold text-slate-900">
                                        Nenhum módulo encontrado para “{searchTerm}”
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSearchTerm('');
                                            setActiveCategory('all');
                                        }}
                                        className="mt-4 rounded-md bg-[#072235] px-4 py-2 text-xs font-semibold text-white"
                                    >
                                        Mostrar todos os 21 módulos
                                    </button>
                                </div>
                            ) : (
                                <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                                    {filteredModules.map((item) => (
                                        <ModuleCard key={item.slug} item={item} />
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Cross-link to Sectorial Ecosystem Products */}
                    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                                <div className="max-w-2xl">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]">
                                        Plataformas especializadas por sector
                                    </p>
                                    <h2 className="mt-2 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl">
                                        Gere uma clínica, consultório dentário, escola, hotel ou holding?
                                    </h2>
                                    <p className="mt-2 text-sm text-slate-600 sm:text-base">
                                        Conheça também as plataformas dedicadas do Ecossistema SIGESC com fluxos específicos para a sua área.
                                    </p>
                                </div>
                                <Link
                                    href="/produtos"
                                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#072235] hover:underline"
                                >
                                    <span>Ver todos os 8 produtos</span>
                                    <FiArrowRight className="h-4 w-4" />
                                </Link>
                            </div>

                            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                {ecosystemProducts
                                    .filter((p) => p.slug !== 'comercial')
                                    .slice(0, 4)
                                    .map((prod) => (
                                        <Link
                                            key={prod.slug}
                                            href={prod.href}
                                            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
                                        >
                                            <div className="aspect-[16/10] overflow-hidden border-b border-slate-200/70 bg-slate-100">
                                                <img
                                                    src={prod.image}
                                                    alt={prod.name}
                                                    loading="lazy"
                                                    className="h-full w-full object-contain object-top"
                                                />
                                            </div>
                                            <div className="p-4">
                                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284c7]">
                                                    {prod.sector}
                                                </p>
                                                <h3 className="mt-1 font-serif text-lg font-semibold text-slate-900">
                                                    {prod.name}
                                                </h3>
                                                <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                                                    {prod.tagline}
                                                </p>
                                            </div>
                                        </Link>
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
