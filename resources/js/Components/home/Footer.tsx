import React, { useState } from 'react';
import axios from 'axios';
import {
    AiFillInstagram,
    AiFillYoutube,
    AiOutlineMail,
} from 'react-icons/ai';
import { BiLogoTiktok } from 'react-icons/bi';
import { BsFacebook, BsPhone } from 'react-icons/bs';
import { Link } from '@inertiajs/react';
import ChatComponent from '@/ui/chat';
import CookieConsentBanner from '@/Components/privacy/CookieConsentBanner';
import { trackEvent } from '@/services/analytics';
import { ecosystemProducts } from '@/services/public/veriables';
import {
    SIGESC_ADMIN_LOGIN_URL,
    SIGESC_ADMIN_URL,
    SIGESC_AGT_CERT_LABEL,
    SIGESC_AGT_CERT_NUMBER,
    SIGESC_GETTING_STARTED_URL,
    SIGESC_WHATSAPP_DISPLAY,
} from '@/services/public/domains';

export default function FooterComponent() {
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState<{
        type: 'ok' | 'err';
        text: string;
    } | null>(null);

    const handleNewsletterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const email = newsletterEmail.trim();
        if (!email) return;

        setSubmitting(true);
        setFeedback(null);
        try {
            await axios.post('/newsletter/new-email', { email });
            trackEvent('newsletter_subscribe', { method: 'footer_form' });
            setNewsletterEmail('');
            setFeedback({
                type: 'ok',
                text: 'Subscrição confirmada! Obrigado por acompanhar o SIGESC.',
            });
        } catch (err: any) {
            const msg =
                err?.response?.data?.message ||
                'Verifique o endereço de email ou tente novamente.';
            setFeedback({ type: 'err', text: msg });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <footer className="border-t border-slate-200 bg-white pt-14 pb-10 text-slate-700">
            <ChatComponent />
            <CookieConsentBanner />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
                    {/* Brand & AGT Seal */}
                    <div className="lg:col-span-4 lg:pr-6">
                        <Link href="/" className="inline-flex items-center gap-2">
                            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#00a5cf] text-lg font-bold text-white">
                                S
                            </span>
                            <span className="text-xl font-bold tracking-tight text-slate-900">
                                IGESC
                            </span>
                        </Link>
                        <p className="mt-4 text-sm leading-relaxed text-slate-600">
                            Ecossistema completo de software empresarial, faturação eletrónica certificada pela AGT, saúde, educação, hotelaria, validação antifraude e contabilidade para Angola.
                        </p>

                        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50/80 px-3.5 py-2.5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-900">
                                {SIGESC_AGT_CERT_LABEL}
                            </p>
                            <p className="mt-0.5 font-mono text-sm font-bold tracking-wider text-[#072030]">
                                {SIGESC_AGT_CERT_NUMBER}
                            </p>
                        </div>

                        <div className="mt-5 space-y-2 text-sm text-slate-600">
                            <div className="flex items-center gap-2.5">
                                <BsPhone className="text-[#00a5cf]" />
                                <span>{SIGESC_WHATSAPP_DISPLAY}</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <AiOutlineMail className="text-[#00a5cf]" />
                                <span>comercial.sigesc@gmail.com</span>
                            </div>
                        </div>

                        <div className="mt-5 flex items-center gap-2">
                            <a
                                href="https://www.facebook.com/Sisgesc"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook SIGESC"
                                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#00a5cf]"
                            >
                                <BsFacebook className="text-lg" />
                            </a>
                            <a
                                href="https://www.tiktok.com/@sigesc"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok SIGESC"
                                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#00a5cf]"
                            >
                                <BiLogoTiktok className="text-lg" />
                            </a>
                            <a
                                href="https://www.instagram.com/sigesc_ao/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram SIGESC"
                                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#00a5cf]"
                            >
                                <AiFillInstagram className="text-lg" />
                            </a>
                            <a
                                href="https://www.youtube.com/@sigescTech"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="YouTube SIGESC"
                                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-[#00a5cf]"
                            >
                                <AiFillYoutube className="text-lg" />
                            </a>
                        </div>
                    </div>

                    {/* Ecossistema SIGESC (8 Products) */}
                    <div className="lg:col-span-3">
                        <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-900">
                            Ecossistema SIGESC
                        </h4>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            {ecosystemProducts.map((prod) => (
                                <li key={prod.slug}>
                                    <Link
                                        href={prod.href}
                                        className="text-slate-600 transition hover:text-[#00a5cf]"
                                    >
                                        {prod.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/produtos"
                                    className="font-semibold text-[#072030] hover:text-[#00a5cf]"
                                >
                                    Ver catálogo completo →
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Novos Módulos & Soluções */}
                    <div className="lg:col-span-3">
                        <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-900">
                            Módulos em Destaque
                        </h4>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            <li>
                                <Link
                                    href="/modules/faturacao-eletronica-agt"
                                    className="text-slate-600 transition hover:text-[#00a5cf]"
                                >
                                    Faturação Eletrónica AGT
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/modules/inteligencia-artificial"
                                    className="text-slate-600 transition hover:text-[#00a5cf]"
                                >
                                    IA Copilot & Agente Meta AI
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/modules/whatsapp-e-omnicanal"
                                    className="text-slate-600 transition hover:text-[#00a5cf]"
                                >
                                    WhatsApp Live Inbox
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/modules/restaurantes"
                                    className="text-slate-600 transition hover:text-[#00a5cf]"
                                >
                                    POS Restauração & Cozinha
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/modules/faturas-parceladas-e-subscricoes"
                                    className="text-slate-600 transition hover:text-[#00a5cf]"
                                >
                                    Faturas Parceladas & Avenças
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/modules/ponto-de-venda"
                                    className="text-slate-600 transition hover:text-[#00a5cf]"
                                >
                                    Ponto de Venda (PDV)
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/modules/gestao-de-funcionarios"
                                    className="text-slate-600 transition hover:text-[#00a5cf]"
                                >
                                    RH, Salários, IRT & INSS
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/modules/loja-virtual"
                                    className="text-slate-600 transition hover:text-[#00a5cf]"
                                >
                                    Loja Virtual & Marketplace
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/solutions"
                                    className="font-semibold text-[#072030] hover:text-[#00a5cf]"
                                >
                                    Todos os 19 módulos →
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Ferramentas, Empresa & Conta */}
                    <div className="lg:col-span-2">
                        <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-slate-900">
                            Empresa & Fiscal
                        </h4>
                        <ul className="mt-4 space-y-2.5 text-sm">
                            <li>
                                <Link href="/prices" className="text-slate-600 hover:text-[#00a5cf]">
                                    Planos e Preços
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/parceria"
                                    className="text-slate-600 hover:text-[#00a5cf]"
                                >
                                    Parceria · 40.000 Kz
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/calculadoras"
                                    className="text-slate-600 hover:text-[#00a5cf]"
                                >
                                    Calculadoras IVA & IRT
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/gerador-de-fatura"
                                    className="text-slate-600 hover:text-[#00a5cf]"
                                >
                                    Gerador de Fatura Grátis
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/blog/posts"
                                    className="text-slate-600 hover:text-[#00a5cf]"
                                >
                                    Blog Fiscal & Gestão
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/carreiras"
                                    className="text-slate-600 hover:text-[#00a5cf]"
                                >
                                    Carreiras
                                </Link>
                            </li>
                            <li>
                                <Link href="/sobre" className="text-slate-600 hover:text-[#00a5cf]">
                                    Sobre o SIGESC
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/downloads"
                                    className="text-slate-600 hover:text-[#00a5cf]"
                                >
                                    Downloads
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-slate-600 hover:text-[#00a5cf]">
                                    Contacto
                                </Link>
                            </li>
                            <li>
                                <a
                                    href={SIGESC_ADMIN_LOGIN_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-600 hover:text-[#00a5cf]"
                                >
                                    Entrar ({SIGESC_ADMIN_URL.replace('https://', '')})
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Wired Newsletter Form */}
                <div className="mb-10 rounded-xl border border-slate-200 bg-slate-50 p-6">
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                        <div>
                            <h4 className="font-serif text-lg font-semibold text-slate-900">
                                Atualizações fiscais AGT e novidades do ecossistema SIGESC
                            </h4>
                            <p className="mt-1 text-sm text-slate-600">
                                Receba alertas sobre legislação fiscal angolana, novos módulos e guias práticos para PME.
                            </p>
                        </div>
                        <form
                            onSubmit={handleNewsletterSubmit}
                            className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
                        >
                            <input
                                id="footer-newsletter-email"
                                type="email"
                                required
                                value={newsletterEmail}
                                onChange={(e) => setNewsletterEmail(e.target.value)}
                                placeholder="O seu email profissional"
                                className="flex-1 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none"
                            />
                            <button
                                type="submit"
                                disabled={submitting}
                                className="rounded-md bg-[#072030] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0c3148] disabled:opacity-60"
                            >
                                {submitting ? 'A enviar…' : 'Subscrever'}
                            </button>
                        </form>
                    </div>
                    {feedback && (
                        <p
                            className={`mt-3 text-xs font-medium ${
                                feedback.type === 'ok' ? 'text-emerald-700' : 'text-red-600'
                            }`}
                        >
                            {feedback.text}
                        </p>
                    )}
                </div>

                {/* Bottom Legal Bar */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
                    <p>
                        © {new Date().getFullYear()} SIGESC — Software de Gestão Comercial. Todos os direitos reservados · Luanda, Angola.
                    </p>
                    <div className="flex flex-wrap items-center gap-5">
                        <Link href="/resources/privacy" className="hover:text-[#00a5cf]">
                            Privacidade
                        </Link>
                        <Link href="/resources/terms" className="hover:text-[#00a5cf]">
                            Termos de Uso
                        </Link>
                        <Link href="/resources/faq" className="hover:text-[#00a5cf]">
                            FAQ
                        </Link>
                        <a
                            href={SIGESC_GETTING_STARTED_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#072030] hover:text-[#00a5cf]"
                        >
                            Criar conta empresa
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
