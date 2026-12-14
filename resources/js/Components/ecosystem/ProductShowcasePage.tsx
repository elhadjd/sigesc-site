import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import { HeaderComponent } from '@/Components/home/Header';
import FooterComponent from '@/Components/home/Footer';
import { FormStateProvider } from '@/contexts/stateForm';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import { User } from '@/types';
import {
    FiArrowRight,
    FiArrowUpRight,
    FiCheck,
    FiChevronDown,
    FiChevronLeft,
    FiChevronRight,
    FiMaximize2,
    FiX,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import {
    buildContextualWhatsAppUrl,
    decorateOutboundUrl,
    trackEvent,
} from '@/services/analytics';

export type ProductScreenshot = {
    key: string;
    group?: string;
    route_hint?: string;
    src: string;
    title: string;
    alt: string;
    summary: string;
};

export type ProductCapability = {
    key: string;
    label?: string;
    title: string;
    body: string;
};

export type ProductCta = {
    label: string;
    href: string;
    external?: boolean;
};

export type ProductTheme = {
    ink?: string;
    deep?: string;
    accent?: string;
    accent_hover?: string;
    accent_light?: string;
    mist?: string;
    surface?: string;
};

export type EcosystemProductPayload = {
    slug: string;
    name: string;
    short_name?: string;
    sector?: string;
    badge?: string;
    kicker?: string;
    tagline?: string;
    headline: string;
    lead: string;
    description: string;
    product_url: string;
    register_url?: string;
    browser_host?: string;
    agt_cert?: string;
    primary_cta?: ProductCta;
    secondary_cta?: ProductCta;
    theme?: ProductTheme;
    stats?: Array<{ value: string; label: string }>;
    highlights: string[];
    screenshots: ProductScreenshot[];
    hero_image: string | null;
    capabilities: ProductCapability[];
    specs?: string[];
    integrations: string[];
    faqs?: Array<{ question: string; answer: string }>;
};

export type SiblingProductItem = {
    key: string;
    slug: string;
    name: string;
    short_name?: string;
    sector?: string;
    tagline: string;
    description: string;
    href: string;
    image: string;
    badge: string;
};

function ActionButton({
    cta,
    variant,
    productSlug,
}: {
    cta: ProductCta;
    variant: 'primary' | 'secondary' | 'light';
    productSlug?: string;
}) {
    const className =
        variant === 'primary'
            ? 'inline-flex items-center justify-center gap-2 rounded-md bg-[var(--pd-accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--pd-accent-hover)]'
            : variant === 'light'
              ? 'inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[var(--pd-deep)] shadow-sm transition hover:bg-slate-100'
              : 'inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/12';

    if (cta.external || cta.href.startsWith('http')) {
        const finalHref = cta.href.includes('wa.me/')
            ? cta.href
            : decorateOutboundUrl(cta.href, productSlug ? { product: productSlug } : undefined);
        return (
            <a
                href={finalHref}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
            >
                <span>{cta.label}</span>
                <FiArrowUpRight className="h-4 w-4" />
            </a>
        );
    }

    return (
        <Link href={cta.href} className={className}>
            <span>{cta.label}</span>
            <FiArrowRight className="h-4 w-4" />
        </Link>
    );
}

function BrowserWindowFrame({
    shot,
    host,
    onZoom,
    priority = false,
}: {
    shot: ProductScreenshot;
    host: string;
    onZoom: (shot: ProductScreenshot) => void;
    priority?: boolean;
}) {
    const displayHost = shot.route_hint || host;

    return (
        <figure className="m-0 w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_22px_50px_-22px_rgba(15,23,42,0.28)]">
            <div className="flex min-w-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-100/95 px-3 py-2.5 sm:px-3.5">
                <div className="flex shrink-0 items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="min-w-0 flex-1 truncate rounded-md border border-slate-200/80 bg-white px-2.5 py-0.5 text-center font-mono text-[11px] font-medium text-slate-600">
                    {displayHost}
                </div>
                <button
                    type="button"
                    onClick={() => onZoom(shot)}
                    aria-label={`Ampliar ecrã: ${shot.title}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-200/70 hover:text-slate-900"
                >
                    <FiMaximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Ampliar HD</span>
                </button>
            </div>
            <button
                type="button"
                onClick={() => onZoom(shot)}
                className="group relative block w-full bg-slate-50 text-left focus:outline-none"
            >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img
                        src={shot.src}
                        alt={shot.alt}
                        title={shot.title}
                        width={1440}
                        height={900}
                        decoding="async"
                        loading={priority ? 'eager' : 'lazy'}
                        className="h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.008]"
                    />
                </div>
            </button>
            <figcaption className="sr-only">
                {shot.title} — {shot.alt}. {shot.summary}
            </figcaption>
        </figure>
    );
}

export type ShowcaseCatalogContext = {
    breadcrumbLabel: string;
    breadcrumbHref: string;
    siblingKicker?: string;
    siblingHeading: string;
    siblingAllLabel: string;
    siblingAllHref: string;
};

export default function ProductShowcasePage({
    auth,
    seo,
    product,
    siblingProducts = [],
    catalogContext,
}: {
    auth: { user: User | null };
    seo?: SeoPayload;
    product: EcosystemProductPayload;
    siblingProducts?: SiblingProductItem[];
    catalogContext?: ShowcaseCatalogContext;
}) {
    const ctx: ShowcaseCatalogContext = catalogContext || {
        breadcrumbLabel: 'Ecossistema SIGESC',
        breadcrumbHref: '/produtos',
        siblingKicker: 'Ecossistema completo',
        siblingHeading: 'Conheça os outros produtos SIGESC',
        siblingAllLabel: 'Ver todos os 8 produtos',
        siblingAllHref: '/produtos',
    };
    const shots = product.screenshots?.length ? product.screenshots : [];
    const [activeIndex, setActiveIndex] = useState(0);
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [lightboxShot, setLightboxShot] = useState<ProductScreenshot | null>(null);

    const groups = useMemo(() => {
        const distinct: Array<{ name: string; count: number; firstIndex: number }> = [];
        const map = new Map<string, number>();
        shots.forEach((shot, idx) => {
            if (!shot.group) return;
            const existingPos = map.get(shot.group);
            if (existingPos === undefined) {
                map.set(shot.group, distinct.length);
                distinct.push({ name: shot.group, count: 1, firstIndex: idx });
            } else {
                distinct[existingPos].count += 1;
            }
        });
        return distinct.length > 1 ? distinct : [];
    }, [shots]);

    const activeShot = shots[activeIndex] || shots[0];
    const activeGroup = activeShot?.group || (groups[0]?.name ?? null);

    const visibleShotsWithIndex = useMemo(() => {
        if (groups.length === 0 || !activeGroup) {
            return shots.map((shot, globalIdx) => ({ shot, globalIdx }));
        }
        return shots
            .map((shot, globalIdx) => ({ shot, globalIdx }))
            .filter(({ shot }) => shot.group === activeGroup);
    }, [shots, groups, activeGroup]);

    const heroShot = shots[0];
    const host = product.browser_host || 'sisgesc.net';

    const primaryCta: ProductCta = product.primary_cta || {
        label: 'Experimentar agora',
        href: product.product_url,
        external: true,
    };
    const secondaryCta: ProductCta = product.secondary_cta || {
        label: 'Agendar demonstração',
        href: `/contact?intent=demo&product=${encodeURIComponent(product.slug)}`,
        external: false,
    };

    useEffect(() => {
        setActiveIndex(0);
        trackEvent(
            'view_product',
            {
                product_slug: product.slug,
                product_name: product.name,
                category: ctx.breadcrumbLabel,
            },
            `view_product:${product.slug}`,
            60000
        );
    }, [product.slug, product.name, ctx.breadcrumbLabel]);

    useEffect(() => {
        if (!lightboxShot) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setLightboxShot(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lightboxShot]);

    const findShot = (key: string, fallbackIdx: number): ProductScreenshot | undefined => {
        return shots.find((s) => s.key === key) || shots[fallbackIdx % Math.max(shots.length, 1)];
    };

    const goPrevShot = () => {
        setActiveIndex((prev) => (prev - 1 + shots.length) % Math.max(shots.length, 1));
    };

    const goNextShot = () => {
        setActiveIndex((prev) => (prev + 1) % Math.max(shots.length, 1));
    };

    const cssVars = {
        '--pd-ink': product.theme?.ink || '#0f202a',
        '--pd-deep': product.theme?.deep || '#082433',
        '--pd-accent': product.theme?.accent || '#0284c7',
        '--pd-accent-hover': product.theme?.accent_hover || '#0369a1',
        '--pd-accent-light': product.theme?.accent_light || '#7dd3fc',
        '--pd-mist': product.theme?.mist || '#f3f7f9',
    } as React.CSSProperties;

    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={seo}
                    fallbackTitle={`${product.name} | Ecossistema SIGESC Angola`}
                    fallbackDescription={product.description}
                />
                <HeaderComponent auth={auth as any} />

                <main
                    id={`product-${product.slug}`}
                    className="overflow-x-clip text-[var(--pd-ink)] antialiased"
                    style={cssVars}
                >
                    {/* Editorial Asymmetric Split Hero */}
                    <section className="bg-[var(--pd-deep)] pt-24 pb-16 text-white sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <nav
                                aria-label="Breadcrumb"
                                className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-white/60"
                            >
                                <Link href="/" className="transition hover:text-white">
                                    Início
                                </Link>
                                <span>/</span>
                                <Link href={ctx.breadcrumbHref} className="transition hover:text-white">
                                    {ctx.breadcrumbLabel}
                                </Link>
                                <span>/</span>
                                <span className="text-white/90">{product.name}</span>
                            </nav>

                            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                                <div className="min-w-0 lg:col-span-5">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent-light)]">
                                        {product.kicker || product.sector || 'Ecossistema SIGESC Angola'}
                                    </p>
                                    <h1 className="mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem]">
                                        {product.headline}
                                    </h1>
                                    <p className="mt-5 text-base leading-relaxed text-white/80 sm:text-lg">
                                        {product.lead}
                                    </p>

                                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                                        <ActionButton
                                            cta={primaryCta}
                                            variant="primary"
                                            productSlug={product.slug}
                                        />
                                        <ActionButton
                                            cta={secondaryCta}
                                            variant="secondary"
                                            productSlug={product.slug}
                                        />
                                    </div>

                                    {product.badge && (
                                        <p className="mt-5 text-xs font-medium text-white/60">
                                            {product.badge}
                                        </p>
                                    )}
                                </div>

                                <div className="min-w-0 lg:col-span-7">
                                    {heroShot && (
                                        <>
                                            <BrowserWindowFrame
                                                shot={heroShot}
                                                host={host}
                                                onZoom={setLightboxShot}
                                                priority
                                            />
                                            {shots.length > 1 && (
                                                <div className="mt-3 flex items-center justify-between text-xs text-white/70">
                                                    <span className="truncate pr-3">{heroShot.title}</span>
                                                    <a
                                                        href="#ecras-reais"
                                                        className="shrink-0 font-semibold text-[var(--pd-accent-light)] hover:underline"
                                                    >
                                                        Explorar {shots.length} ecrãs reais ↓
                                                    </a>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>

                            {product.stats && product.stats.length > 0 && (
                                <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4">
                                    {product.stats.map((stat) => (
                                        <div key={stat.label}>
                                            <p className="font-serif text-xl font-semibold tracking-tight text-white sm:text-2xl">
                                                {stat.value}
                                            </p>
                                            <p className="mt-1 text-xs font-medium text-white/65 sm:text-sm">
                                                {stat.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Modern Strategic Interactive Screenshots Studio */}
                    {shots.length > 1 && (
                        <section
                            id="ecras-reais"
                            className="border-b border-slate-200/80 bg-[var(--pd-mist)] py-16 sm:py-24"
                        >
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                                    <div className="max-w-3xl">
                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]">
                                            Interface real em produção
                                        </p>
                                        <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[var(--pd-ink)] sm:text-4xl">
                                            Tour estratégico pelos ecrãs do {product.name}
                                        </h2>
                                        <p className="mt-3 text-base text-slate-600 sm:text-lg">
                                            Navegue pelas áreas funcionais abaixo para inspecionar cada interface real em operação ou clique no ecrã para ampliar em alta resolução (1440×900).
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2 self-start lg:self-auto">
                                        <button
                                            type="button"
                                            onClick={goPrevShot}
                                            aria-label="Ecrã anterior"
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                                        >
                                            <FiChevronLeft className="h-4 w-4" />
                                        </button>
                                        <span className="px-2 text-xs font-semibold text-slate-600">
                                            {activeIndex + 1} / {shots.length}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={goNextShot}
                                            aria-label="Próximo ecrã"
                                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                                        >
                                            <FiChevronRight className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Optional Strategic Domain Group Filter Pills */}
                                {groups.length > 0 && (
                                    <div
                                        role="tablist"
                                        aria-label="Áreas funcionais"
                                        className="mt-8 flex flex-wrap gap-2 border-b border-slate-200/90 pb-5"
                                    >
                                        {groups.map((grp) => {
                                            const isGrpActive = grp.name === activeGroup;
                                            return (
                                                <button
                                                    key={grp.name}
                                                    type="button"
                                                    role="tab"
                                                    aria-selected={isGrpActive}
                                                    onClick={() => setActiveIndex(grp.firstIndex)}
                                                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                                                        isGrpActive
                                                            ? 'bg-[var(--pd-deep)] text-white shadow-sm'
                                                            : 'border border-slate-300/90 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950'
                                                    }`}
                                                >
                                                    <span>{grp.name}</span>
                                                    <span
                                                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                                            isGrpActive
                                                                ? 'bg-white/20 text-white'
                                                                : 'bg-slate-100 text-slate-600'
                                                        }`}
                                                    >
                                                        {grp.count}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}

                                {/* Split Master-Detail Interactive Studio */}
                                <div className="mt-8 grid items-start gap-7 lg:grid-cols-12 lg:gap-9">
                                    <div className="min-w-0 space-y-2.5 lg:col-span-4">
                                        {visibleShotsWithIndex.map(({ shot, globalIdx }, localIdx) => {
                                            const isActive = globalIdx === activeIndex;
                                            return (
                                                <button
                                                    key={shot.key}
                                                    id={`tab-shot-${shot.key}`}
                                                    type="button"
                                                    onClick={() => setActiveIndex(globalIdx)}
                                                    className={`w-full rounded-xl border p-4 text-left transition ${
                                                        isActive
                                                            ? 'border-[var(--pd-accent)] bg-white shadow-md ring-1 ring-[var(--pd-accent)]/25'
                                                            : 'border-slate-200/90 bg-white/75 hover:border-slate-300 hover:bg-white'
                                                    }`}
                                                >
                                                    <div className="flex items-start gap-3">
                                                        <span
                                                            className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                                                                isActive
                                                                    ? 'bg-[var(--pd-accent)] text-white'
                                                                    : 'bg-slate-100 text-slate-500'
                                                            }`}
                                                        >
                                                            {String(localIdx + 1).padStart(2, '0')}
                                                        </span>
                                                        <div className="min-w-0 flex-1">
                                                            <p
                                                                className={`text-sm font-semibold leading-snug ${
                                                                    isActive
                                                                        ? 'text-[var(--pd-ink)]'
                                                                        : 'text-slate-700'
                                                                }`}
                                                            >
                                                                {shot.title}
                                                            </p>
                                                            {isActive && (
                                                                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                                                    {shot.summary}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {activeShot && (
                                        <div className="min-w-0 lg:col-span-8">
                                            <BrowserWindowFrame
                                                shot={activeShot}
                                                host={host}
                                                onZoom={setLightboxShot}
                                            />
                                            <div className="mt-4 flex flex-col justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-3 sm:flex-row sm:items-center">
                                                <div className="min-w-0">
                                                    <h3 className="text-sm font-semibold text-[var(--pd-ink)] sm:text-base">
                                                        {activeShot.title}
                                                    </h3>
                                                    <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                                                        {activeShot.summary}
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => setLightboxShot(activeShot)}
                                                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                                                >
                                                    <FiMaximize2 className="h-3.5 w-3.5" />
                                                    <span>Ver em ecrã inteiro</span>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Deep-Dive Alternating Capabilities */}
                    {product.capabilities && product.capabilities.length > 0 && (
                        <section className="bg-white py-16 sm:py-24">
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                <div className="max-w-3xl">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]">
                                        Arquitetura funcional
                                    </p>
                                    <h2 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[var(--pd-ink)] sm:text-4xl">
                                        Desenhado para a realidade operacional de Angola
                                    </h2>
                                    <p className="mt-3 text-base text-slate-600 sm:text-lg">
                                        {product.tagline}
                                    </p>
                                </div>

                                <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-24">
                                    {product.capabilities.map((cap, idx) => {
                                        const shot = findShot(cap.key, idx);
                                        const reverse = idx % 2 === 1;
                                        return (
                                            <div
                                                key={cap.key}
                                                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                                            >
                                                <div
                                                    className={`min-w-0 lg:col-span-5 ${
                                                        reverse ? 'lg:order-2' : ''
                                                    }`}
                                                >
                                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]">
                                                        {cap.label || `0${idx + 1} · Fluxo integrado`}
                                                    </p>
                                                    <h3 className="mt-2.5 font-serif text-2xl font-semibold leading-snug text-[var(--pd-ink)] sm:text-3xl">
                                                        {cap.title}
                                                    </h3>
                                                    <p className="mt-4 text-base leading-relaxed text-slate-600">
                                                        {cap.body}
                                                    </p>
                                                    {shot && (
                                                        <p className="mt-4 border-t border-slate-200 pt-3 text-xs font-medium text-slate-500">
                                                            Ecrã correspondente: <strong className="text-slate-700">{shot.title}</strong>
                                                        </p>
                                                    )}
                                                </div>

                                                <div
                                                    className={`min-w-0 lg:col-span-7 ${
                                                        reverse ? 'lg:order-1' : ''
                                                    }`}
                                                >
                                                    {shot && (
                                                        <BrowserWindowFrame
                                                            shot={shot}
                                                            host={host}
                                                            onZoom={setLightboxShot}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Highlights + Technical Specs & Ecosystem Integration */}
                    <section className="border-t border-slate-200/80 bg-[var(--pd-mist)] py-16 sm:py-24">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="grid gap-12 lg:grid-cols-12">
                                <div className="lg:col-span-7">
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]">
                                        O que está incluído
                                    </p>
                                    <h2 className="mt-2 font-serif text-2xl font-semibold text-[var(--pd-ink)] sm:text-3xl">
                                        Capacidades essenciais do {product.name}
                                    </h2>
                                    <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
                                        {product.highlights.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-3 rounded-lg border border-slate-200/80 bg-white p-4 text-sm leading-relaxed text-slate-700"
                                            >
                                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--pd-deep)] text-white">
                                                    <FiCheck className="h-3 w-3" />
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="lg:col-span-5">
                                    <div className="rounded-xl bg-[var(--pd-deep)] p-7 text-white sm:p-8">
                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent-light)]">
                                            Especificações & Ecossistema
                                        </p>
                                        <h3 className="mt-2 font-serif text-2xl font-semibold">
                                            Integração nativa SIGESC
                                        </h3>
                                        <p className="mt-2 text-sm text-white/75">
                                            Todos os produtos partilham a mesma exigência técnica, segurança de dados e conformidade fiscal em Angola.
                                        </p>

                                        {product.specs && product.specs.length > 0 && (
                                            <ul className="mt-6 space-y-3 border-t border-white/12 pt-5 text-sm text-white/85">
                                                {product.specs.map((spec) => (
                                                    <li key={spec} className="flex items-start gap-2.5">
                                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pd-accent-light)]" />
                                                        <span>{spec}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {product.integrations && product.integrations.length > 0 && (
                                            <div className="mt-6 border-t border-white/12 pt-5">
                                                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/60">
                                                    Ligações com outros produtos SIGESC
                                                </p>
                                                <ul className="mt-3 space-y-2.5 text-sm text-white/85">
                                                    {product.integrations.map((line) => (
                                                        <li key={line} className="flex items-start gap-2.5">
                                                            <FiCheck className="mt-1 h-4 w-4 shrink-0 text-[var(--pd-accent-light)]" />
                                                            <span>{line}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    {product.faqs && product.faqs.length > 0 && (
                        <section className="bg-white py-16 sm:py-24">
                            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]">
                                    Dúvidas frequentes
                                </p>
                                <h2 className="mt-2 font-serif text-3xl font-semibold text-[var(--pd-ink)] sm:text-4xl">
                                    Perguntas sobre o {product.name}
                                </h2>

                                <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                                    {product.faqs.map((faq, idx) => {
                                        const isOpen = openFaq === idx;
                                        return (
                                            <div key={faq.question}>
                                                <button
                                                    type="button"
                                                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                                                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                                                >
                                                    <span className="text-base font-semibold text-[var(--pd-ink)] sm:text-lg">
                                                        {faq.question}
                                                    </span>
                                                    <FiChevronDown
                                                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                                                            isOpen ? 'rotate-180' : ''
                                                        }`}
                                                    />
                                                </button>
                                                {isOpen && (
                                                    <p className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base">
                                                        {faq.answer}
                                                    </p>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Sibling Ecosystem Products Strip */}
                    {siblingProducts.length > 0 && (
                        <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
                            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]">
                                            {ctx.siblingKicker || 'Ecossistema completo'}
                                        </p>
                                        <h2 className="mt-2 font-serif text-2xl font-semibold text-[var(--pd-ink)] sm:text-3xl">
                                            {ctx.siblingHeading}
                                        </h2>
                                    </div>
                                    <Link
                                        href={ctx.siblingAllHref}
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--pd-deep)] hover:underline"
                                    >
                                        <span>{ctx.siblingAllLabel}</span>
                                        <FiArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>

                                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                    {siblingProducts.slice(0, 4).map((sib) => (
                                        <Link
                                            key={sib.slug}
                                            href={sib.href || `/produtos/${sib.slug}`}
                                            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-md"
                                        >
                                            <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                                                <img
                                                    src={sib.image}
                                                    alt={`SIGESC — ${sib.name}: ${sib.tagline}`}
                                                    width={1440}
                                                    height={900}
                                                    decoding="async"
                                                    loading="lazy"
                                                    className="h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.02]"
                                                />
                                            </div>
                                            <div className="flex flex-1 flex-col p-5">
                                                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                                                    {sib.sector}
                                                </p>
                                                <h3 className="mt-1.5 font-serif text-lg font-semibold text-slate-900 group-hover:text-[var(--pd-accent)]">
                                                    {sib.name}
                                                </h3>
                                                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                                                    {sib.tagline}
                                                </p>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Final Action Banner */}
                    <section className="bg-[var(--pd-deep)] py-14 text-white sm:py-16">
                        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
                            <div className="max-w-2xl">
                                <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
                                    Pronto para implementar o {product.name}?
                                </h2>
                                <p className="mt-2.5 text-sm text-white/75 sm:text-base">
                                    Fale com a nossa equipa em Luanda para uma demonstração personalizada, consulte os planos em Kwanzas ou comece imediatamente na plataforma.
                                </p>
                                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-[var(--pd-accent-light)]">
                                    <Link href="/prices" className="hover:underline">
                                        Consultar planos e preços em Kwanzas →
                                    </Link>
                                    <Link href="/parceria" className="hover:underline">
                                        Programa Parceiro & Revenda →
                                    </Link>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <ActionButton
                                    cta={primaryCta}
                                    variant="light"
                                    productSlug={product.slug}
                                />
                                <ActionButton
                                    cta={{
                                        label: 'Pedir demonstração',
                                        href: `/contact?intent=demo&product=${encodeURIComponent(product.slug)}`,
                                        external: false,
                                    }}
                                    variant="secondary"
                                    productSlug={product.slug}
                                />
                                <a
                                    href={buildContextualWhatsAppUrl(
                                        `Olá! Vim da página ${product.name} em sisgesc.net e gostaria de falar com a equipa comercial.`
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                                >
                                    <FaWhatsapp className="h-4 w-4" />
                                    <span>WhatsApp Comercial</span>
                                </a>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Full-Resolution Screenshot Lightbox */}
                {lightboxShot && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={lightboxShot.title}
                        onClick={() => setLightboxShot(null)}
                        className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8"
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-xl bg-white shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                                        {lightboxShot.title}
                                    </h3>
                                    <p className="text-xs text-slate-500">{lightboxShot.summary}</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setLightboxShot(null)}
                                    aria-label="Fechar pré-visualização"
                                    className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                                >
                                    <FiX className="h-5 w-5" />
                                </button>
                            </div>
                            <div className="max-h-[calc(92vh-4.5rem)] overflow-auto bg-slate-100 p-2 sm:p-4">
                                <img
                                    src={lightboxShot.src}
                                    alt={lightboxShot.alt}
                                    title={lightboxShot.title}
                                    width={1440}
                                    height={900}
                                    className="mx-auto h-auto max-w-full rounded border border-slate-200"
                                />
                            </div>
                        </div>
                    </div>
                )}

                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
