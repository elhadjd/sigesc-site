import React, { useEffect, useMemo, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    FiArrowRight,
    FiArrowUpRight,
    FiCheck,
    FiChevronDown,
} from 'react-icons/fi';
import FooterComponent from '@/Components/home/Footer';
import { HeaderComponent } from '@/Components/home/Header';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import {
    buildContextualWhatsAppUrl,
    decorateOutboundUrl,
    trackEvent,
} from '@/services/analytics';
import {
    SIGESC_AGT_CERT_NUMBER,
    SIGESC_GETTING_STARTED_URL,
} from '@/services/public/domains';

type NormalizedPlan = {
    id: string;
    name: string;
    subtitle: string;
    monthlyFormatted: string;
    annualFormatted: string;
    periodLabel: string;
    highlighted?: boolean;
    badge?: string;
    features: string[];
    ctaLabel: string;
    ctaHref: string;
    external?: boolean;
};

const ANGOLA_FALLBACK_PLANS: NormalizedPlan[] = [
    {
        id: 'essencial',
        name: 'Essencial PME',
        subtitle: 'Para lojas, prestadores de serviços e microempresas em arranque',
        monthlyFormatted: '15.000 Kz',
        annualFormatted: '150.000 Kz',
        periodLabel: '/mês',
        features: [
            `Faturação Eletrónica Certificada AGT (${SIGESC_AGT_CERT_NUMBER})`,
            'Ponto de Venda (PDV) rápido com modo offline',
            'Gestão de Stock e catálogo de produtos/serviços',
            'Emissão de FT, FR, Proformas, Recibos e SAF-T (AO)',
            'Até 3 utilizadores e 1 estabelecimento',
            'Suporte técnico em horário comercial',
        ],
        ctaLabel: 'Começar avaliação gratuita',
        ctaHref: SIGESC_GETTING_STARTED_URL,
        external: true,
    },
    {
        id: 'profissional',
        name: 'Profissional & Omnicanal',
        subtitle: 'Para empresas em crescimento, retalho multi-caixa e restauração',
        monthlyFormatted: '28.500 Kz',
        annualFormatted: '285.000 Kz',
        periodLabel: '/mês',
        highlighted: true,
        badge: 'Mais Escolhido em Angola',
        features: [
            'Tudo do Essencial + Séries Fiscais Eletrónicas AGT ilimitadas',
            'POS Restauração (salas, mesas e cozinha) + Agendamentos',
            'Gestão Financeira, Compras, Parcelas e Subscrições',
            'Recursos Humanos completo (Folha Salarial, IRT e INSS)',
            'CRM Kanban + WhatsApp Live Inbox + Assistente IA Copilot',
            'Loja Virtual própria ({empresa}.sisgesc.net) e Marketplace',
            'Multiarmazém (até 3 filiais) e suporte prioritário',
        ],
        ctaLabel: 'Testar Plano Profissional',
        ctaHref: SIGESC_GETTING_STARTED_URL,
        external: true,
    },
    {
        id: 'corporativo',
        name: 'Corporativo & Multiempresa',
        subtitle: 'Para redes de lojas, distribuidoras, holdings e grandes operações',
        monthlyFormatted: 'Sob consulta',
        annualFormatted: 'Proposta anual',
        periodLabel: '',
        badge: 'Escala & Integração',
        features: [
            'Todos os 19 módulos do SIGESC Comercial sem limite de utilizadores',
            'Filiais e armazéns ilimitados nas 18 províncias de Angola',
            'Salas de Videoconferência HD, Agente Meta AI e Dropshipping',
            'Integração com SIGESC HUB (Contabilidade PGC Angola)',
            'Validação OCR antifraude (SIGESC Pagamento Inteligente)',
            'Formação dedicada à equipa e gestor de conta em Luanda',
        ],
        ctaLabel: 'Solicitar proposta corporativa',
        ctaHref: '/contact',
        external: false,
    },
];

const PRICING_FAQS = [
    {
        q: 'Quais são os métodos de pagamento aceites em Angola?',
        a: 'Aceitamos Transferência Bancária (IBAN BAI, BFA, Millennium Atlântico, BIC), Multicaixa Express, Referência Multicaixa e pagamento presencial.',
    },
    {
        q: 'Todos os planos incluem certificação oficial da AGT?',
        a: `Sim. Todos os planos operam sobre o software certificado pela Administração Geral Tributária sob o n.º ${SIGESC_AGT_CERT_NUMBER}, incluindo exportação SAF-T (AO) e Faturação Eletrónica.`,
    },
    {
        q: 'Existe período de teste gratuito antes de pagar?',
        a: 'Sim. Pode criar a conta da sua empresa em admin.sisgesc.net/getting-started e validar os módulos com a sua equipa antes de subscrever.',
    },
    {
        q: 'Sou revendedor, consultor de TI ou contabilista. Existe um plano de parceria?',
        a: 'Sim! O Programa Parceiro SIGESC custa 40.000 Kz/mês com licenças ilimitadas (cloud e offline) para revenda e implantação, ou modalidade Freelancer sem mensalidade com 30% de comissão.',
    },
];

function formatKwanza(val: any): string {
    const num = Number(val);
    if (!Number.isFinite(num) || num <= 0) return String(val || 'Sob consulta');
    return `${new Intl.NumberFormat('pt-AO').format(Math.round(num))} Kz`;
}

export default function PricesPage() {
    const { props } = usePage<{
        auth: any;
        seo?: SeoPayload;
        plans?: any;
    }>();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    useEffect(() => {
        trackEvent('view_pricing', { billing_cycle: billingCycle }, 'view_pricing', 60000);
    }, []);

    const resolvedPlans: NormalizedPlan[] = useMemo(() => {
        const raw = Array.isArray(props.plans)
            ? props.plans
            : Array.isArray(props.plans?.data)
              ? props.plans.data
              : [];

        const validRaw = raw.filter((p: any) => {
            const monthly = Number(p?.monthly_price ?? p?.price ?? p?.amount ?? 0);
            const name = String(p?.name ?? p?.title ?? '').trim().toLowerCase();
            const isEnglishCyclePlaceholder = [
                'quarterly',
                'semi-annual',
                'one year',
                'monthly plan',
            ].includes(name);
            return Number.isFinite(monthly) && monthly > 0 && name.length > 0 && !isEnglishCyclePlaceholder;
        });

        if (validRaw.length >= 2) {
            return validRaw.slice(0, 4).map((p: any, idx: number) => {
                const monthly = p.monthly_price ?? p.price ?? p.amount;
                const annual = p.annual_price ?? p.yearly_price ?? (Number(monthly) ? Number(monthly) * 10 : null);
                const planFeatures: string[] = Array.isArray(p.features)
                    ? p.features.map((f: any) => (typeof f === 'string' ? f : f?.name || '')).filter(Boolean)
                    : ANGOLA_FALLBACK_PLANS[Math.min(idx, 2)].features;

                return {
                    id: String(p.id ?? idx),
                    name: String(p.name ?? p.title ?? `Plano ${idx + 1}`),
                    subtitle: String(
                        p.description ?? ANGOLA_FALLBACK_PLANS[Math.min(idx, 2)].subtitle
                    ),
                    monthlyFormatted: formatKwanza(monthly),
                    annualFormatted: annual ? formatKwanza(annual) : formatKwanza(monthly),
                    periodLabel: Number(monthly) > 0 ? '/mês' : '',
                    highlighted: idx === 1 || Boolean(p.popular || p.recommended),
                    badge: idx === 1 ? 'Mais Escolhido' : undefined,
                    features:
                        planFeatures.length > 0
                            ? planFeatures
                            : ANGOLA_FALLBACK_PLANS[Math.min(idx, 2)].features,
                    ctaLabel: 'Começar agora',
                    ctaHref: SIGESC_GETTING_STARTED_URL,
                    external: true,
                };
            });
        }

        return ANGOLA_FALLBACK_PLANS;
    }, [props.plans]);

    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={props.seo}
                    fallbackTitle={`Planos e Preços SIGESC Angola | Software Certificado AGT ${SIGESC_AGT_CERT_NUMBER}`}
                    fallbackDescription="Consulte os planos em Kwanzas (AOA) do SIGESC Comercial certificado pela AGT em Angola: PDV, Faturação Eletrónica, Stock, Restauração, IA, WhatsApp e RH."
                />
                <HeaderComponent auth={props.auth} />

                <main className="bg-white text-[#0b1e2d] antialiased">
                    {/* Hero */}
                    <section className="bg-[#072030] pt-14 pb-16 text-white sm:pt-20 sm:pb-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="mx-auto max-w-3xl text-center">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                                    Preços Transparentes em Kwanzas (AOA) · AGT {SIGESC_AGT_CERT_NUMBER}
                                </p>
                                <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                                    Planos dimensionados para cada fase da sua empresa em Angola
                                </h1>
                                <p className="mt-4 text-base text-white/80 sm:text-lg">
                                    Sem taxas escondidas de instalação. Inclui atualizações fiscais da AGT, cópias de segurança na cloud e suporte local especializado.
                                </p>

                                <div className="mt-8 inline-flex rounded-lg border border-white/15 bg-white/10 p-1">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setBillingCycle('monthly');
                                            trackEvent('select_billing_cycle', {
                                                billing_cycle: 'monthly',
                                            });
                                        }}
                                        className={`rounded-md px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                                            billingCycle === 'monthly'
                                                ? 'bg-white text-[#072030] shadow-sm'
                                                : 'text-white/80 hover:text-white'
                                        }`}
                                    >
                                        Subscrição Mensal
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setBillingCycle('annual');
                                            trackEvent('select_billing_cycle', {
                                                billing_cycle: 'annual',
                                            });
                                        }}
                                        className={`rounded-md px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                                            billingCycle === 'annual'
                                                ? 'bg-white text-[#072030] shadow-sm'
                                                : 'text-white/80 hover:text-white'
                                        }`}
                                    >
                                        Subscrição Anual (2 meses oferta)
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Plans Cards */}
                    <section className="bg-[#f3f7fa] py-16 sm:py-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="grid gap-8 lg:grid-cols-3">
                                {resolvedPlans.map((plan) => {
                                    const displayPrice =
                                        billingCycle === 'annual'
                                            ? plan.annualFormatted
                                            : plan.monthlyFormatted;
                                    const displayPeriod =
                                        !plan.periodLabel
                                            ? ''
                                            : billingCycle === 'annual'
                                              ? '/ano'
                                              : plan.periodLabel;

                                    return (
                                        <article
                                            key={plan.id}
                                            className={`flex flex-col rounded-2xl p-8 transition ${
                                                plan.highlighted
                                                    ? 'bg-[#072030] text-white shadow-xl'
                                                    : 'border border-slate-200 bg-white text-slate-900 shadow-sm'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <h2 className="font-serif text-2xl font-semibold">
                                                    {plan.name}
                                                </h2>
                                                {plan.badge && (
                                                    <span
                                                        className={`rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                                                            plan.highlighted
                                                                ? 'bg-[#0284c7] text-white'
                                                                : 'bg-slate-100 text-slate-700'
                                                        }`}
                                                    >
                                                        {plan.badge}
                                                    </span>
                                                )}
                                            </div>

                                            <p
                                                className={`mt-2 text-sm leading-relaxed ${
                                                    plan.highlighted
                                                        ? 'text-white/75'
                                                        : 'text-slate-600'
                                                }`}
                                            >
                                                {plan.subtitle}
                                            </p>

                                            <div className="my-7 border-y border-current/10 py-6">
                                                <span className="font-serif text-4xl font-semibold">
                                                    {displayPrice}
                                                </span>
                                                {displayPeriod && (
                                                    <span
                                                        className={`ml-1.5 text-sm ${
                                                            plan.highlighted
                                                                ? 'text-white/65'
                                                                : 'text-slate-500'
                                                        }`}
                                                    >
                                                        {displayPeriod}
                                                    </span>
                                                )}
                                            </div>

                                            <ul className="mb-8 flex-1 space-y-3 text-sm">
                                                {plan.features.map((feat) => (
                                                    <li
                                                        key={feat}
                                                        className="flex items-start gap-2.5"
                                                    >
                                                        <FiCheck
                                                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                                                                plan.highlighted
                                                                    ? 'text-[#7dd3fc]'
                                                                    : 'text-[#0284c7]'
                                                            }`}
                                                        />
                                                        <span
                                                            className={
                                                                plan.highlighted
                                                                    ? 'text-white/90'
                                                                    : 'text-slate-700'
                                                            }
                                                        >
                                                            {feat}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>

                                            {plan.external ? (
                                                <a
                                                    href={decorateOutboundUrl(plan.ctaHref, {
                                                        plan: plan.id,
                                                        cycle: billingCycle,
                                                    })}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3.5 text-sm font-semibold transition ${
                                                        plan.highlighted
                                                            ? 'bg-[#0284c7] text-white hover:bg-[#0369a1]'
                                                            : 'bg-[#072030] text-white hover:bg-[#0c3148]'
                                                    }`}
                                                >
                                                    <span>{plan.ctaLabel}</span>
                                                    <FiArrowUpRight className="h-4 w-4" />
                                                </a>
                                            ) : (
                                                <Link
                                                    href={`/contact?intent=pricing&product=comercial&plan=${encodeURIComponent(
                                                        plan.id
                                                    )}&cycle=${billingCycle}`}
                                                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#072030] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0c3148]"
                                                >
                                                    <span>{plan.ctaLabel}</span>
                                                    <FiArrowRight className="h-4 w-4" />
                                                </Link>
                                            )}
                                        </article>
                                    );
                                })}
                            </div>

                            {/* Partner & Sectorial Products Callout */}
                            <div className="mt-12 grid gap-6 md:grid-cols-2">
                                <div className="rounded-xl border border-slate-200 bg-white p-7">
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0284c7]">
                                        Programa Parceiro & Revenda
                                    </p>
                                    <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">
                                        40.000 Kz/mês com licenças ilimitadas (cloud e offline)
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-600">
                                        Revenda e implemente o SIGESC nos seus clientes empresariais ou atue como Freelancer com 30% de comissão sem mensalidade.
                                    </p>
                                    <Link
                                        href="/parceria"
                                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:text-[#0284c7]"
                                    >
                                        <span>Ver condições de Parceria</span>
                                        <FiArrowRight className="h-4 w-4" />
                                    </Link>
                                </div>

                                <div className="rounded-xl border border-slate-200 bg-white p-7">
                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0284c7]">
                                        Produtos Sectoriais & API
                                    </p>
                                    <h3 className="mt-2 font-serif text-xl font-semibold text-slate-900">
                                        Hospitalar, Odonto, Escolar, Hotelaria, Pagamentos & API
                                    </h3>
                                    <p className="mt-2 text-sm text-slate-600">
                                        Precisa de licenciamento específico para clínica, consultório dentário, escola, hotel, validação OCR ou API para Developers?
                                    </p>
                                    <div className="mt-4 flex flex-wrap gap-4">
                                        <Link
                                            href="/produtos"
                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:text-[#0284c7]"
                                        >
                                            <span>Explorar os 8 produtos</span>
                                            <FiArrowRight className="h-4 w-4" />
                                        </Link>
                                        <a
                                            href={buildContextualWhatsAppUrl(
                                                'Olá! Estou na página de Preços em sisgesc.net e gostaria de pedir uma cotação para os produtos do ecossistema SIGESC.'
                                            )}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0284c7] hover:underline"
                                        >
                                            <span>Pedir cotação no WhatsApp</span>
                                            <FiArrowUpRight className="h-4 w-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* FAQs */}
                    <section className="bg-white py-16 sm:py-20">
                        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                            <h2 className="font-serif text-3xl font-semibold text-slate-900">
                                Perguntas frequentes sobre subscrição e pagamentos
                            </h2>
                            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                                {PRICING_FAQS.map((item, idx) => {
                                    const open = openFaq === idx;
                                    return (
                                        <div key={item.q}>
                                            <button
                                                type="button"
                                                onClick={() => setOpenFaq(open ? null : idx)}
                                                className="flex w-full items-center justify-between gap-4 py-5 text-left"
                                            >
                                                <span className="text-base font-semibold text-slate-900">
                                                    {item.q}
                                                </span>
                                                <FiChevronDown
                                                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                                                        open ? 'rotate-180' : ''
                                                    }`}
                                                />
                                            </button>
                                            {open && (
                                                <p className="pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                                                    {item.a}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                </main>

                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
