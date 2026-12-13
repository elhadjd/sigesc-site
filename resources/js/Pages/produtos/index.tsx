import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { HeaderComponent } from '@/Components/home/Header';
import FooterComponent from '@/Components/home/Footer';
import { FormStateProvider } from '@/contexts/stateForm';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import { User } from '@/types';
import {
    SIGESC_AGT_CERT_NUMBER,
    SIGESC_GETTING_STARTED_URL,
} from '@/services/public/domains';
import { FiArrowRight, FiArrowUpRight, FiCheck } from 'react-icons/fi';

type CatalogProduct = {
    key: string;
    slug?: string;
    name: string;
    short_name?: string;
    sector?: string;
    tagline: string;
    description: string;
    href: string;
    external_url: string;
    cta: string;
    image: string;
    badge: string;
    highlights?: string[];
};

const FILTER_GROUPS: Array<{ id: string; label: string; slugs: string[] }> = [
    { id: 'all', label: 'Todos os produtos (8)', slugs: [] },
    { id: 'erp', label: 'ERP & Contabilidade', slugs: ['comercial', 'hub'] },
    { id: 'saude', label: 'Saúde & Medicina Dentária', slugs: ['hospitalar', 'odonto'] },
    { id: 'sectoriais', label: 'Educação & Hotelaria', slugs: ['escolar', 'hotelaria'] },
    {
        id: 'infra',
        label: 'Pagamentos OCR & API Developers',
        slugs: ['pagamento-inteligente', 'developers'],
    },
];

export default function ProdutosIndex({
    auth,
    seo,
    products,
}: {
    auth: { user: User | null };
    seo?: SeoPayload;
    products: CatalogProduct[];
}) {
    const [activeGroup, setActiveGroup] = useState('all');
    const list = products?.length ? products : [];

    const filtered =
        activeGroup === 'all'
            ? list
            : list.filter((p) => {
                  const group = FILTER_GROUPS.find((g) => g.id === activeGroup);
                  const slug = p.slug || p.key;
                  return group ? group.slugs.includes(slug) : true;
              });

    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={seo}
                    fallbackTitle="Ecossistema de Produtos SIGESC | ERP, Saúde, Educação, Hotelaria, Pagamentos e API"
                    fallbackDescription="Conheça os 8 produtos oficiais SIGESC em Angola: Comercial ERP, Hospitalar, Odonto, Escolar, Hotelaria, Pagamento Inteligente, Developers API e HUB."
                />
                <HeaderComponent auth={auth as any} />

                <main className="bg-white text-[#0c1f2c] antialiased">
                    {/* Clean Editorial Ecosystem Hero */}
                    <section className="bg-[#072030] pt-24 pb-16 text-white sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                                <div className="lg:col-span-6">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                                        Ecossistema SIGESC Angola · 8 Plataformas Integradas
                                    </p>
                                    <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-5xl">
                                        Software especializado para cada sector, unido pelo mesmo núcleo fiscal
                                    </h1>
                                    <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                                        Do ERP SIGESC Comercial certificado pela AGT ({SIGESC_AGT_CERT_NUMBER}) às plataformas dedicadas para Hospitais, Clínicas Dentárias, Escolas, Hotéis, Validação Antifraude de Pagamentos, API para Programadores e Contabilidade Multiempresa.
                                    </p>

                                    <div className="mt-8 flex flex-wrap gap-3.5">
                                        <Link
                                            href="/produtos/comercial"
                                            className="inline-flex items-center gap-2 rounded-md bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0369a1]"
                                        >
                                            <span>Ver SIGESC Comercial</span>
                                            <FiArrowRight className="h-4 w-4" />
                                        </Link>
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/12"
                                        >
                                            <span>Falar com consultor</span>
                                        </Link>
                                    </div>
                                </div>

                                <div className="lg:col-span-6">
                                    <div className="overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl">
                                        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3.5 py-2">
                                            <div className="flex items-center gap-1.5">
                                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                            </div>
                                            <span className="rounded border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-medium text-slate-500">
                                                admin.sisgesc.net
                                            </span>
                                            <span className="text-[11px] font-semibold text-slate-500">
                                                AGT {SIGESC_AGT_CERT_NUMBER}
                                            </span>
                                        </div>
                                        <div className="aspect-[16/10] bg-slate-100">
                                            <img
                                                src="/img/comercial/dashboard.png"
                                                alt="Painel executivo do SIGESC Comercial em Angola"
                                                className="h-full w-full object-contain object-top"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4">
                                <div>
                                    <p className="font-serif text-2xl font-semibold">8 Produtos</p>
                                    <p className="mt-1 text-xs text-white/65 sm:text-sm">
                                        Soluções próprias e nativas para Angola
                                    </p>
                                </div>
                                <div>
                                    <p className="font-serif text-2xl font-semibold">
                                        {SIGESC_AGT_CERT_NUMBER}
                                    </p>
                                    <p className="mt-1 text-xs text-white/65 sm:text-sm">
                                        Certificação oficial Faturação Eletrónica AGT
                                    </p>
                                </div>
                                <div>
                                    <p className="font-serif text-2xl font-semibold">100% em Kwanzas</p>
                                    <p className="mt-1 text-xs text-white/65 sm:text-sm">
                                        IVA 14%, IRT, INSS, PGC Angola e Multicaixa
                                    </p>
                                </div>
                                <div>
                                    <p className="font-serif text-2xl font-semibold">API & Cloud</p>
                                    <p className="mt-1 text-xs text-white/65 sm:text-sm">
                                        Sincronização segura entre unidades e HUB
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Filterable 8-Product Showcase */}
                    <section className="bg-[#f3f7f9] py-16 sm:py-24">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                                <div className="max-w-2xl">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]">
                                        Catálogo oficial
                                    </p>
                                    <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0c1f2c] sm:text-4xl">
                                        Escolha a plataforma certa para a sua operação
                                    </h2>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {FILTER_GROUPS.map((group) => {
                                        const active = activeGroup === group.id;
                                        return (
                                            <button
                                                key={group.id}
                                                type="button"
                                                onClick={() => setActiveGroup(group.id)}
                                                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                                                    active
                                                        ? 'bg-[#072030] text-white shadow-sm'
                                                        : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950'
                                                }`}
                                            >
                                                {group.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="mt-14 space-y-16 sm:space-y-20">
                                {filtered.map((product, index) => {
                                    const reverse = index % 2 === 1;
                                    const slug = product.slug || product.key;
                                    const internalPath = `/produtos/${slug}`;
                                    return (
                                        <article
                                            key={product.key}
                                            className="grid items-center gap-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12"
                                        >
                                            <div
                                                className={`lg:col-span-5 ${
                                                    reverse ? 'lg:order-2' : ''
                                                }`}
                                            >
                                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0284c7]">
                                                    {product.sector || product.badge}
                                                </p>
                                                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0c1f2c] sm:text-3xl">
                                                    {product.name}
                                                </h3>
                                                <p className="mt-1.5 text-sm font-medium text-slate-500">
                                                    {product.tagline}
                                                </p>
                                                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                                                    {product.description}
                                                </p>

                                                {product.highlights && product.highlights.length > 0 && (
                                                    <ul className="mt-5 space-y-2">
                                                        {product.highlights.map((item) => (
                                                            <li
                                                                key={item}
                                                                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                                                            >
                                                                <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" />
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}

                                                <div className="mt-7 flex flex-wrap gap-3">
                                                    <Link
                                                        href={internalPath}
                                                        className="inline-flex items-center gap-2 rounded-md bg-[#072030] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0c3148]"
                                                    >
                                                        <span>Ver página e ecrãs</span>
                                                        <FiArrowRight className="h-4 w-4" />
                                                    </Link>
                                                    {product.external_url && (
                                                        <a
                                                            href={product.external_url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                                        >
                                                            <span>Aceder</span>
                                                            <FiArrowUpRight className="h-4 w-4" />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>

                                            <div
                                                className={`lg:col-span-7 ${
                                                    reverse ? 'lg:order-1' : ''
                                                }`}
                                            >
                                                <Link
                                                    href={internalPath}
                                                    className="group block overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm"
                                                >
                                                    <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2">
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                                            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                                        </div>
                                                        <span className="text-[11px] font-medium text-slate-500">
                                                            {product.badge}
                                                        </span>
                                                    </div>
                                                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            loading={index < 2 ? 'eager' : 'lazy'}
                                                            className="h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.01]"
                                                        />
                                                    </div>
                                                </Link>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Final Ecosystem CTA */}
                    <section className="bg-[#072030] py-16 text-white">
                        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
                            <div className="max-w-2xl">
                                <h2 className="font-serif text-3xl font-semibold">
                                    Não sabe por qual produto começar?
                                </h2>
                                <p className="mt-3 text-base text-white/75">
                                    A nossa equipa analisa a estrutura da sua empresa, clínica, escola, hotel ou grupo económico e configura a arquitetura SIGESC ideal.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3.5">
                                <a
                                    href={SIGESC_GETTING_STARTED_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-md bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0369a1]"
                                >
                                    <span>Testar SIGESC Comercial</span>
                                    <FiArrowUpRight className="h-4 w-4" />
                                </a>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                                >
                                    <span>Agendar consultoria gratuita</span>
                                </Link>
                            </div>
                        </div>
                    </section>
                </main>

                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
