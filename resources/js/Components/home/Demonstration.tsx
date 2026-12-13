import React, { Suspense, useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import { User } from '@/types';
import {
    ecosystemProducts,
    features,
    performanceMetrics,
} from '@/services/public/veriables';
import {
    SIGESC_AGT_CERT_NUMBER,
    SIGESC_GETTING_STARTED_URL,
    SIGESC_WHATSAPP_URL,
} from '@/services/public/domains';
import {
    FiArrowRight,
    FiArrowUpRight,
    FiCheck,
    FiMaximize2,
    FiX,
} from 'react-icons/fi';

const Contacts = React.lazy(() => import('../contact'));
const CEOSection = React.lazy(() => import('./ceo'));

export interface textPreviewTs {
    content: string | null | undefined;
    state: boolean;
}

const HERO_SCREENS = [
    {
        key: 'dashboard',
        label: 'Painel Executivo',
        src: '/img/comercial/dashboard.png',
        alt: 'Painel executivo do SIGESC Comercial com receitas, despesas e vendas em Kwanzas',
        caption: 'Visão consolidada em tempo real de faturação, tesouraria, stock e desempenho comercial.',
    },
    {
        key: 'agt',
        label: 'Faturação Eletrónica AGT',
        src: '/img/comercial/agt-fe.png',
        alt: 'Consola de Faturação Eletrónica AGT FE/323/AGT/2026 no SIGESC Comercial',
        caption: 'Séries fiscais eletrónicas, assinatura criptográfica JWS RSA, QR Code e submissão direta à AGT.',
    },
    {
        key: 'ia',
        label: 'IA Copilot ERP',
        src: '/img/comercial/ia-copilot.png',
        alt: 'Assistente de Inteligência Artificial Copilot integrado ao SIGESC Comercial',
        caption: 'Analise vendas, margens, clientes devedores e reposição de stock conversando em português.',
    },
    {
        key: 'whatsapp',
        label: 'WhatsApp Live Inbox',
        src: '/img/comercial/whatsapp-inbox.png',
        alt: 'Caixa multiagente WhatsApp Live Inbox no SIGESC Comercial',
        caption: 'Atendimento multiagente oficial em tempo real para WhatsApp, Instagram e Messenger.',
    },
    {
        key: 'restaurante',
        label: 'PDV & Restauração',
        src: '/img/comercial/restaurante-pedidos.png',
        alt: 'Gestão de salas, mesas e cozinha no POS Restauração do SIGESC Comercial',
        caption: 'Terminal PDV rápido para balcão e modo completo de Restauração com mesas e cozinha.',
    },
    {
        key: 'rh',
        label: 'RH, IRT & INSS',
        src: '/img/comercial/rh-impostos.png',
        alt: 'Processamento salarial com IRT e INSS de Angola no SIGESC Comercial',
        caption: 'Folha salarial angolana automatizada com escalões IRT (OGE 2026), INSS (3% / 8%) e recibos.',
    },
];

const FREE_TOOLS = [
    {
        title: 'Calculadoras Fiscais 2026',
        desc: 'Simule IVA 14%, IRT Grupo A e C (Lei n.º 14/25), Imposto Industrial e retenção 6,5%.',
        href: '/calculadoras',
    },
    {
        title: 'Gerador de Fatura Grátis',
        desc: 'Crie e imprima faturas, proformas e recibos em Kwanzas no navegador sem registo.',
        href: '/gerador-de-fatura',
    },
    {
        title: 'Gerador QR & Código de Barras',
        desc: 'Gere códigos EAN-13, CODE128 e QR Codes personalizados com o logótipo da empresa.',
        href: '/gerador-de-codigo-barras',
    },
    {
        title: 'Biblioteca de Modelos A4',
        desc: 'Mais de 20 modelos editáveis de fatura, proforma e orçamento prontos para imprimir.',
        href: '/modelos-de-fatura',
    },
    {
        title: 'Pergunte ao Especialista',
        desc: 'Esclareça dúvidas práticas sobre obrigações fiscais AGT, IVA, IRT e gestão em Angola.',
        href: '/pergunte-ao-especialista',
    },
];

export const Demonstration = ({ auth }: { auth: { user: User | null } }) => {
    const [activeHeroTab, setActiveHeroTab] = useState(0);
    const [zoomScreen, setZoomScreen] = useState<{
        title: string;
        src: string;
        caption: string;
    } | null>(null);

    const activeScreen = HERO_SCREENS[activeHeroTab] || HERO_SCREENS[0];
    const newModules = features.filter((f) => f.isNew);
    const coreModules = features.filter((f) => !f.isNew);

    useEffect(() => {
        if (!zoomScreen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setZoomScreen(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [zoomScreen]);

    return (
        <main className="bg-white text-[#0b1e2d] antialiased">
            {/* Editorial & SaaS Flagship Hero */}
            <section className="bg-[#072030] pt-10 pb-16 text-white sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-5">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                                Software Certificado pela AGT · {SIGESC_AGT_CERT_NUMBER}
                            </p>
                            <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl">
                                A plataforma completa para faturar e gerir empresas em Angola
                            </h1>
                            <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
                                Novo SIGESC Comercial com Faturação Eletrónica AGT, PDV online/offline, POS Restauração, Stock multiarmazém, Assistente IA Copilot, WhatsApp Live Inbox, RH (IRT/INSS) e um ecossistema de 8 produtos especializados.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3.5">
                                <a
                                    href={SIGESC_GETTING_STARTED_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369a1]"
                                >
                                    <span>Começar avaliação gratuita</span>
                                    <FiArrowUpRight className="h-4 w-4" />
                                </a>
                                <Link
                                    href="/produtos"
                                    className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/12"
                                >
                                    <span>Conhecer os 8 produtos</span>
                                    <FiArrowRight className="h-4 w-4" />
                                </Link>
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/65">
                                <span className="inline-flex items-center gap-1.5">
                                    <FiCheck className="h-3.5 w-3.5 text-[#7dd3fc]" />
                                    Conformidade AGT 2026
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <FiCheck className="h-3.5 w-3.5 text-[#7dd3fc]" />
                                    Cloud, Desktop & Mobile
                                </span>
                                <span className="inline-flex items-center gap-1.5">
                                    <FiCheck className="h-3.5 w-3.5 text-[#7dd3fc]" />
                                    Suporte local em Luanda
                                </span>
                            </div>
                        </div>

                        {/* Interactive Live UI Browser Preview */}
                        <div className="lg:col-span-7">
                            <div className="mb-3 flex flex-wrap gap-1.5">
                                {HERO_SCREENS.map((scr, idx) => {
                                    const active = idx === activeHeroTab;
                                    return (
                                        <button
                                            key={scr.key}
                                            type="button"
                                            onClick={() => setActiveHeroTab(idx)}
                                            className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                                                active
                                                    ? 'bg-[#0284c7] text-white shadow-sm'
                                                    : 'bg-white/10 text-white/75 hover:bg-white/18 hover:text-white'
                                            }`}
                                        >
                                            {scr.label}
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="overflow-hidden rounded-xl border border-white/15 bg-white shadow-[0_28px_60px_-20px_rgba(0,0,0,0.55)]">
                                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3.5 py-2">
                                    <div className="flex items-center gap-1.5">
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                                    </div>
                                    <span className="rounded border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-medium text-slate-500">
                                        admin.sisgesc.net — {activeScreen.label}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setZoomScreen({
                                                title: activeScreen.label,
                                                src: activeScreen.src,
                                                caption: activeScreen.caption,
                                            })
                                        }
                                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-slate-600 transition hover:bg-slate-200/70"
                                    >
                                        <FiMaximize2 className="h-3.5 w-3.5" />
                                        <span className="hidden sm:inline">Ampliar</span>
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setZoomScreen({
                                            title: activeScreen.label,
                                            src: activeScreen.src,
                                            caption: activeScreen.caption,
                                        })
                                    }
                                    className="block w-full bg-slate-100 text-left focus:outline-none"
                                >
                                    <div className="aspect-[16/10] w-full overflow-hidden">
                                        <img
                                            src={activeScreen.src}
                                            alt={activeScreen.alt}
                                            width={1440}
                                            height={900}
                                            decoding="async"
                                            loading="eager"
                                            fetchPriority="high"
                                            className="h-full w-full object-contain object-top"
                                        />
                                    </div>
                                </button>
                            </div>
                            <p className="mt-2.5 text-xs text-white/70">
                                {activeScreen.caption}
                            </p>
                        </div>
                    </div>

                    {/* Verified Metrics Band */}
                    <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4">
                        {performanceMetrics.map((m) => (
                            <div key={m.label}>
                                <p className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                                    {m.number}
                                </p>
                                <p className="mt-1 text-xs font-medium text-white/65 sm:text-sm">
                                    {m.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Spotlight: 5 New Standalone Modules of SIGESC Comercial */}
            <section className="border-b border-slate-200 bg-[#f3f7fa] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div className="max-w-3xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]">
                                Novas funcionalidades lançadas
                            </p>
                            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[#0b1e2d] sm:text-4xl">
                                Conheça os 5 novos módulos do SIGESC Comercial
                            </h2>
                            <p className="mt-3 text-base text-slate-600 sm:text-lg">
                                Cada nova funcionalidade possui página dedicada com demonstração real da interface em produção.
                            </p>
                        </div>
                        <Link
                            href="/solutions"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:underline"
                        >
                            <span>Ver todos os 19 módulos</span>
                            <FiArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-8 lg:grid-cols-2">
                        {newModules.slice(0, 2).map((mod) => (
                            <article
                                key={mod.slug}
                                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md"
                            >
                                <Link
                                    href={mod.href}
                                    className="block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100"
                                >
                                    <img
                                        src={mod.image}
                                        alt={mod.name}
                                        loading="lazy"
                                        className="h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.012]"
                                    />
                                </Link>
                                <div className="flex flex-1 flex-col p-6 sm:p-7">
                                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284c7]">
                                        {mod.badge}
                                    </p>
                                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-slate-900">
                                        <Link href={mod.href} className="hover:text-[#0284c7]">
                                            {mod.name}
                                        </Link>
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                                        {mod.desc}
                                    </p>
                                    <ul className="mt-4 space-y-1.5">
                                        {mod.highlights.map((h) => (
                                            <li
                                                key={h}
                                                className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm"
                                            >
                                                <FiCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" />
                                                <span>{h}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-6 pt-2">
                                        <Link
                                            href={mod.href}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#072030] group-hover:text-[#0284c7]"
                                        >
                                            <span>Abrir página dedicada</span>
                                            <FiArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-8 grid gap-7 md:grid-cols-3">
                        {newModules.slice(2).map((mod) => (
                            <article
                                key={mod.slug}
                                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md"
                            >
                                <Link
                                    href={mod.href}
                                    className="block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100"
                                >
                                    <img
                                        src={mod.image}
                                        alt={mod.name}
                                        loading="lazy"
                                        className="h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.015]"
                                    />
                                </Link>
                                <div className="flex flex-1 flex-col p-6">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284c7]">
                                        {mod.badge}
                                    </p>
                                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-slate-900">
                                        <Link href={mod.href} className="hover:text-[#0284c7]">
                                            {mod.name}
                                        </Link>
                                    </h3>
                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                                        {mod.desc}
                                    </p>
                                    <Link
                                        href={mod.href}
                                        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] group-hover:text-[#0284c7]"
                                    >
                                        <span>Ver detalhes e ecrãs</span>
                                        <FiArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Complete 8-Product SIGESC Ecosystem Showcase */}
            <section className="bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div className="max-w-3xl">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]">
                                Ecossistema SIGESC Angola
                            </p>
                            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[#0b1e2d] sm:text-4xl">
                                8 plataformas especializadas para cada sector económico
                            </h2>
                            <p className="mt-3 text-base text-slate-600 sm:text-lg">
                                Comércio, Saúde, Medicina Dentária, Ensino, Hotelaria, Antifraude Bancária, API Fiscal para Programadores e Contabilidade Multiempresa PGC.
                            </p>
                        </div>
                        <Link
                            href="/produtos"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:underline"
                        >
                            <span>Explorar catálogo de produtos</span>
                            <FiArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                        {ecosystemProducts.map((prod) => {
                            const Icon = prod.icon;
                            return (
                                <Link
                                    key={prod.slug}
                                    href={prod.href}
                                    className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-md"
                                >
                                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                                        <img
                                            src={prod.image}
                                            alt={prod.name}
                                            loading="lazy"
                                            className="h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.02]"
                                        />
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284c7]">
                                                {prod.sector}
                                            </span>
                                            <Icon className="h-4 w-4 text-slate-400 group-hover:text-[#0284c7]" />
                                        </div>
                                        <h3 className="mt-1.5 font-serif text-lg font-semibold text-slate-900 group-hover:text-[#0284c7]">
                                            {prod.name}
                                        </h3>
                                        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                            {prod.tagline}
                                        </p>
                                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#072030] group-hover:text-[#0284c7]">
                                            <span>Ver produto</span>
                                            <FiArrowRight className="h-3.5 w-3.5" />
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Core ERP Modules Directory */}
            <section className="border-y border-slate-200 bg-[#f3f7fa] py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]">
                            Gestão 360° da empresa
                        </p>
                        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0b1e2d] sm:text-4xl">
                            Todos os módulos essenciais incluídos na mesma base de dados
                        </h2>
                        <p className="mt-3 text-base text-slate-600">
                            Sem integrações frágeis nem duplicação de fichas de clientes ou artigos: do PDV à folha salarial com IRT e à Loja Virtual com subdomínio próprio.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {coreModules.map((mod) => {
                            const Icon = mod.icon;
                            return (
                                <Link
                                    key={mod.slug}
                                    href={mod.href}
                                    className="group flex items-start gap-4 rounded-xl border border-slate-200/90 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#072030] text-white transition group-hover:bg-[#0284c7]">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <h3 className="font-serif text-base font-semibold text-slate-900 group-hover:text-[#0284c7]">
                                            {mod.name}
                                        </h3>
                                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                            {mod.desc}
                                        </p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="mt-10 flex flex-wrap gap-3">
                        <Link
                            href="/solutions"
                            className="inline-flex items-center gap-2 rounded-md bg-[#072030] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c3148]"
                        >
                            <span>Explorar catálogo completo de 19 módulos</span>
                            <FiArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/prices"
                            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                        >
                            <span>Consultar planos e preços</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Free Fiscal & Business Tools for Angola */}
            <section className="bg-white py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]">
                            Utilitários públicos gratuitos
                        </p>
                        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0b1e2d]">
                            Ferramentas fiscais gratuitas para empresários e contabilistas em Angola
                        </h2>
                    </div>

                    <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                        {FREE_TOOLS.map((tool) => (
                            <Link
                                key={tool.href}
                                href={tool.href}
                                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-slate-300 hover:bg-white hover:shadow-sm"
                            >
                                <div>
                                    <h3 className="font-serif text-base font-semibold text-slate-900 group-hover:text-[#0284c7]">
                                        {tool.title}
                                    </h3>
                                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                        {tool.desc}
                                    </p>
                                </div>
                                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#072030] group-hover:text-[#0284c7]">
                                    <span>Usar grátis</span>
                                    <FiArrowRight className="h-3.5 w-3.5" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partnership Banner */}
            <section className="bg-[#072030] py-16 text-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-center gap-8 lg:grid-cols-12">
                        <div className="lg:col-span-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                                Programa Oficial de Parceria SIGESC Angola
                            </p>
                            <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                                Revenda com licenças ilimitadas por 40.000 Kz/mês ou ganhe 30% como Freelancer
                            </h2>
                            <p className="mt-3 max-w-2xl text-base text-white/80">
                                Ideal para empresas de TI, consultores, contabilistas e comerciais em todas as 18 províncias de Angola.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3.5 lg:col-span-4 lg:justify-end">
                            <Link
                                href="/parceria"
                                className="inline-flex items-center gap-2 rounded-md bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0369a1]"
                            >
                                <span>Conhecer Programa de Parceria</span>
                                <FiArrowRight className="h-4 w-4" />
                            </Link>
                            <a
                                href={SIGESC_WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                <span>WhatsApp</span>
                                <FiArrowUpRight className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership & Contact */}
            <Suspense fallback={<div className="h-32 bg-slate-50" />}>
                <CEOSection />
            </Suspense>

            <Suspense fallback={<div className="h-32 bg-white" />}>
                <Contacts auth={auth as any} />
            </Suspense>

            {/* Lightbox Modal for Hero Screens */}
            {zoomScreen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={zoomScreen.title}
                    onClick={() => setZoomScreen(null)}
                    className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-xl bg-white shadow-2xl"
                    >
                        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
                            <div>
                                <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                                    SIGESC Comercial — {zoomScreen.title}
                                </h3>
                                <p className="text-xs text-slate-500">{zoomScreen.caption}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setZoomScreen(null)}
                                aria-label="Fechar"
                                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                            >
                                <FiX className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="max-h-[calc(92vh-4.5rem)] overflow-auto bg-slate-100 p-2 sm:p-4">
                            <img
                                src={zoomScreen.src}
                                alt={zoomScreen.title}
                                className="mx-auto h-auto max-w-full rounded border border-slate-200"
                            />
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};
