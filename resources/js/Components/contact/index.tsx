import React, { useEffect, useState } from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { FaWhatsapp } from 'react-icons/fa';
import {
    FiCheckCircle,
    FiClock,
    FiMail,
    FiMapPin,
    FiPhone,
    FiSend,
    FiShield,
} from 'react-icons/fi';
import { toast, ToastContainer } from 'react-toastify';
import {
    buildContextualWhatsAppUrl,
    getStoredAttribution,
    trackEvent,
} from '@/services/analytics';
import {
    SIGESC_AGT_CERT_NUMBER,
    SIGESC_WHATSAPP_DISPLAY,
} from '@/services/public/domains';
import { ecosystemProducts } from '@/services/public/veriables';

export type ContactPrefill = {
    intent?: string;
    product?: string;
    plan?: string;
    cycle?: string;
};

const INTENT_OPTIONS = [
    { value: 'demo', label: 'Agendar Demonstração Personalizada' },
    { value: 'pricing', label: 'Proposta Comercial / Planos & Preços' },
    { value: 'partner', label: 'Candidatura — Parceiro Oficial (40.000 Kz/mês)' },
    { value: 'freelancer', label: 'Candidatura — Parceiro Freelancer (30% comissão)' },
    { value: 'hardware', label: 'Cotação de Equipamentos POS & Impressoras' },
    { value: 'desktop', label: 'Instalador Desktop / Modo Offline Assistido' },
    { value: 'contact', label: 'Dúvida Geral ou Suporte Comercial' },
];

function buildDefaultMessage(intent: string, productSlug: string, planSlug: string, cycle: string): string {
    const prodName =
        ecosystemProducts.find((p) => p.slug === productSlug)?.name ||
        (productSlug ? `SIGESC (${productSlug})` : 'Ecossistema SIGESC');
    const cycleLabel = cycle === 'annual' ? 'anual' : cycle === 'monthly' ? 'mensal' : '';

    switch (intent) {
        case 'demo':
            return `Olá equipa SIGESC, gostaria de agendar uma demonstração personalizada do ${prodName} para a nossa empresa em Angola.`;
        case 'partner':
            return 'Olá equipa SIGESC, tenho interesse em aderir ao Programa Parceiro Oficial (40.000 Kz/mês com licenças ilimitadas cloud e offline) para revenda e implementação em Angola.';
        case 'freelancer':
            return 'Olá equipa SIGESC, gostaria de me candidatar à modalidade Parceiro Freelancer (30% de comissão sobre indicações comerciais fechadas).';
        case 'pricing':
            return `Olá equipa SIGESC, gostaria de receber uma proposta comercial${planSlug ? ` para o plano ${planSlug}` : ''}${cycleLabel ? ` (${cycleLabel})` : ''} no ${prodName}.`;
        case 'hardware':
            return 'Olá equipa SIGESC, gostaria de solicitar cotação de equipamentos POS compatíveis (impressoras térmicas, leitores de código de barras e terminais).';
        case 'desktop':
            return 'Olá equipa SIGESC, gostaria de solicitar o instalador Desktop / Offline assistido do SIGESC Comercial para a nossa operação.';
        default:
            return '';
    }
}

export default function Contacts({
    compact = true,
    prefill,
}: {
    compact?: boolean;
    auth?: any;
    prefill?: ContactPrefill;
}) {
    const { props } = usePage<{
        flash?: { success?: string; error?: string; message?: string };
    }>();

    const [submittedSuccess, setSubmittedSuccess] = useState<string | null>(null);

    const resolveInitialParams = () => {
        const search =
            typeof window !== 'undefined'
                ? new URLSearchParams(window.location.search)
                : new URLSearchParams();
        const rawIntent = (prefill?.intent || search.get('intent') || 'demo').toLowerCase();
        const validIntent = INTENT_OPTIONS.some((o) => o.value === rawIntent)
            ? rawIntent
            : 'demo';
        const product = (prefill?.product || search.get('product') || 'comercial').toLowerCase();
        const plan = (prefill?.plan || search.get('plan') || '').toLowerCase();
        const cycle = (prefill?.cycle || search.get('cycle') || '').toLowerCase();
        return { intent: validIntent, product, plan, cycle };
    };

    const initial = resolveInitialParams();
    const attr = getStoredAttribution();

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        surname: '',
        email: '',
        phone: '',
        company_name: '',
        nif: '',
        lead_type: initial.intent,
        product_slug: initial.product,
        plan_slug: initial.plan,
        billing_cycle: initial.cycle,
        message: buildDefaultMessage(
            initial.intent,
            initial.product,
            initial.plan,
            initial.cycle
        ),
        newsletter: true,
        account: false,
        source_url:
            typeof window !== 'undefined'
                ? window.location.pathname + window.location.search
                : '/contact',
        utm_source: attr.utm_source || '',
        utm_medium: attr.utm_medium || '',
        utm_campaign: attr.utm_campaign || '',
        utm_term: attr.utm_term || '',
        utm_content: attr.utm_content || '',
        gclid: attr.gclid || '',
        fbclid: attr.fbclid || '',
    });

    useEffect(() => {
        const latestAttr = getStoredAttribution();
        setData((prev) => ({
            ...prev,
            source_url: window.location.pathname + window.location.search,
            utm_source: latestAttr.utm_source || prev.utm_source,
            utm_medium: latestAttr.utm_medium || prev.utm_medium,
            utm_campaign: latestAttr.utm_campaign || prev.utm_campaign,
            utm_term: latestAttr.utm_term || prev.utm_term,
            utm_content: latestAttr.utm_content || prev.utm_content,
            gclid: latestAttr.gclid || prev.gclid,
            fbclid: latestAttr.fbclid || prev.fbclid,
        }));
    }, []);

    const handleIntentChange = (nextIntent: string) => {
        const autoMsg = buildDefaultMessage(
            nextIntent,
            data.product_slug,
            data.plan_slug,
            data.billing_cycle
        );
        setData((prev) => ({
            ...prev,
            lead_type: nextIntent,
            message:
                !prev.message || prev.message.startsWith('Olá equipa SIGESC,')
                    ? autoMsg
                    : prev.message,
        }));
    };

    const handleProductChange = (nextProduct: string) => {
        const autoMsg = buildDefaultMessage(
            data.lead_type,
            nextProduct,
            data.plan_slug,
            data.billing_cycle
        );
        setData((prev) => ({
            ...prev,
            product_slug: nextProduct,
            message:
                !prev.message || prev.message.startsWith('Olá equipa SIGESC,')
                    ? autoMsg
                    : prev.message,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmittedSuccess(null);

        post('/contact/sendMessage', {
            preserveScroll: true,
            onSuccess: () => {
                trackEvent('generate_lead', {
                    lead_type: data.lead_type,
                    product_slug: data.product_slug,
                    plan_slug: data.plan_slug || undefined,
                    billing_cycle: data.billing_cycle || undefined,
                });
                const confirmText =
                    'Recebemos o seu pedido! A nossa equipa comercial em Luanda entrará em contacto consigo muito em breve.';
                setSubmittedSuccess(confirmText);
                toast.success(confirmText);
                reset('name', 'surname', 'email', 'phone', 'company_name', 'nif');
            },
            onError: () => {
                toast.error('Por favor verifique os campos assinalados e tente novamente.');
            },
        });
    };

    const whatsappHref = buildContextualWhatsAppUrl(
        `Olá! Estou na página de contacto em sisgesc.net (${
            INTENT_OPTIONS.find((i) => i.value === data.lead_type)?.label || 'Comercial'
        }) e gostaria de atendimento imediato.`
    );

    const generalError = (errors as Record<string, string | undefined>)['0'];

    return (
        <section
            id="contacto-comercial"
            className={compact ? 'bg-[#f4f7fa] py-16 sm:py-20' : 'py-6'}
        >
            <ToastContainer position="bottom-right" />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {compact && (
                    <div className="mb-10 max-w-2xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]">
                            Atendimento Comercial & Demonstrações · Angola
                        </p>
                        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#072030] sm:text-4xl">
                            Fale com um especialista SIGESC em Luanda
                        </h2>
                        <p className="mt-3 text-base text-slate-600">
                            Agende uma demonstração ao vivo para a sua equipa, peça uma proposta corporativa ou candidate-se ao programa de parceria.
                        </p>
                    </div>
                )}

                <div className="grid gap-8 lg:grid-cols-12">
                    {/* Left Column: Direct Angola Channels */}
                    <div className="flex flex-col justify-between rounded-2xl bg-[#072030] p-7 text-white sm:p-9 lg:col-span-5">
                        <div>
                            <span className="inline-flex items-center gap-2 rounded border border-amber-300/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-200">
                                <FiShield className="h-3.5 w-3.5" />
                                AGT {SIGESC_AGT_CERT_NUMBER}
                            </span>
                            <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl">
                                Suporte próximo para empresas nas 18 províncias de Angola
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-slate-300">
                                Acompanhamos desde a configuração das séries fiscais eletrónicas AGT até à formação presencial ou remota dos seus operadores.
                            </p>

                            <div className="mt-8 space-y-5 border-t border-white/12 pt-6 text-sm">
                                <div className="flex items-start gap-3.5">
                                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7dd3fc]">
                                        <FiMapPin className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="font-semibold text-white">Sede Operacional</p>
                                        <p className="text-slate-300">Luanda, República de Angola</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7dd3fc]">
                                        <FiPhone className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="font-semibold text-white">Linha Comercial & WhatsApp</p>
                                        <a
                                            href={`tel:+244929147445`}
                                            className="text-slate-200 hover:text-[#7dd3fc]"
                                        >
                                            {SIGESC_WHATSAPP_DISPLAY}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7dd3fc]">
                                        <FiMail className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="font-semibold text-white">E-mail Comercial</p>
                                        <a
                                            href="mailto:comercial.sigesc@gmail.com"
                                            className="text-slate-200 hover:text-[#7dd3fc]"
                                        >
                                            comercial.sigesc@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5">
                                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7dd3fc]">
                                        <FiClock className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="font-semibold text-white">Horário de Atendimento</p>
                                        <p className="text-slate-300">
                                            Segunda a Sexta, 08h00 – 18h00 (WAT / Luanda)
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 border-t border-white/12 pt-6">
                            <p className="text-xs font-medium text-slate-300">
                                Prefere resposta imediata no WhatsApp?
                            </p>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
                            >
                                <FaWhatsapp className="h-5 w-5" />
                                <span>Falar agora no WhatsApp Comercial</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Qualified Lead & Demo Request Form */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
                        {(submittedSuccess || props.flash?.success || props.flash?.message) && (
                            <div
                                role="status"
                                className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                            >
                                <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                                <div>
                                    <p className="font-semibold">Pedido registado com sucesso</p>
                                    <p className="mt-0.5 text-emerald-800">
                                        {submittedSuccess || props.flash?.success || props.flash?.message}
                                    </p>
                                </div>
                            </div>
                        )}

                        {(generalError || props.flash?.error) && (
                            <div
                                role="alert"
                                className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                            >
                                {generalError || props.flash?.error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="lead_type"
                                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                    >
                                        Tipo de Pedido
                                    </label>
                                    <select
                                        id="lead_type"
                                        value={data.lead_type}
                                        onChange={(e) => handleIntentChange(e.target.value)}
                                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                    >
                                        {INTENT_OPTIONS.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label
                                        htmlFor="product_slug"
                                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                    >
                                        Produto SIGESC
                                    </label>
                                    <select
                                        id="product_slug"
                                        value={data.product_slug}
                                        onChange={(e) => handleProductChange(e.target.value)}
                                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                    >
                                        {ecosystemProducts.map((p) => (
                                            <option key={p.slug} value={p.slug}>
                                                {p.name}
                                            </option>
                                        ))}
                                        <option value="ecossistema">Vários Produtos / Ecossistema</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="contact_name"
                                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                    >
                                        Nome *
                                    </label>
                                    <input
                                        id="contact_name"
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Ex.: Mateus"
                                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact_surname"
                                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                    >
                                        Apelido
                                    </label>
                                    <input
                                        id="contact_surname"
                                        type="text"
                                        value={data.surname}
                                        onChange={(e) => setData('surname', e.target.value)}
                                        placeholder="Ex.: Domingos"
                                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                    />
                                    {errors.surname && (
                                        <p className="mt-1 text-xs text-red-600">{errors.surname}</p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="contact_email"
                                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                    >
                                        E-mail Profissional *
                                    </label>
                                    <input
                                        id="contact_email"
                                        type="email"
                                        required
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="nome@empresa.co.ao"
                                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                    />
                                    {errors.email && (
                                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact_phone"
                                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                    >
                                        Telefone / WhatsApp *
                                    </label>
                                    <input
                                        id="contact_phone"
                                        type="tel"
                                        required
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        placeholder="+244 923 000 000"
                                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                    />
                                    {errors.phone && (
                                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                                    )}
                                </div>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="company_name"
                                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                    >
                                        Nome da Empresa
                                    </label>
                                    <input
                                        id="company_name"
                                        type="text"
                                        value={data.company_name}
                                        onChange={(e) => setData('company_name', e.target.value)}
                                        placeholder="Ex.: Kwanza Distribuição, Lda"
                                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="company_nif"
                                        className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                    >
                                        NIF (Opcional)
                                    </label>
                                    <input
                                        id="company_nif"
                                        type="text"
                                        value={data.nif}
                                        onChange={(e) => setData('nif', e.target.value)}
                                        placeholder="Ex.: 5000123456"
                                        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact_message"
                                    className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
                                >
                                    Mensagem / Necessidades da Operação *
                                </label>
                                <textarea
                                    id="contact_message"
                                    rows={4}
                                    required
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Indique o sector da sua empresa, número de utilizadores/lojas ou dúvidas específicas (mín. 10 caracteres)..."
                                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                                />
                                {errors.message && (
                                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                                )}
                            </div>

                            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-600">
                                <input
                                    type="checkbox"
                                    checked={Boolean(data.newsletter)}
                                    onChange={(e) => setData('newsletter', e.target.checked)}
                                    className="rounded border-slate-300 text-[#00a5cf] focus:ring-[#00a5cf]"
                                />
                                <span>
                                    Desejo receber atualizações fiscais sobre a AGT e novidades do ecossistema SIGESC.
                                </span>
                            </label>

                            <div className="pt-1">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#00a5cf] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0090b5] disabled:opacity-60"
                                >
                                    <FiSend className="h-4 w-4" />
                                    <span>
                                        {processing ? 'A enviar pedido...' : 'Enviar pedido à equipa SIGESC'}
                                    </span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
