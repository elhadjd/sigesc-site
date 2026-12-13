import React from 'react';
import { Link } from '@inertiajs/react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiArrowUpRight, FiCheckCircle, FiShield } from 'react-icons/fi';
import { buildContextualWhatsAppUrl, decorateOutboundUrl } from '@/services/analytics';
import {
    SIGESC_ADMIN_LOGIN_URL,
    SIGESC_AGT_CERT_NUMBER,
} from '@/services/public/domains';

export default function Payment({
    email,
    fiscalIdentification,
}: {
    email?: string;
    fiscalIdentification?: string;
}) {
    const whatsappMsg = `Olá equipa SIGESC! Gostaria de regularizar/renovar a subscrição da minha empresa${
        fiscalIdentification ? ` (NIF: ${fiscalIdentification})` : ''
    }${email ? ` (${email})` : ''}.`;

    return (
        <section className="bg-[#f4f7fa] py-16 sm:py-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="bg-[#072030] px-7 py-8 text-white sm:px-10">
                        <span className="inline-flex items-center gap-2 rounded border border-amber-300/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-200">
                            <FiShield className="h-3.5 w-3.5" />
                            Subscrições SIGESC Angola · AGT {SIGESC_AGT_CERT_NUMBER}
                        </span>
                        <h1 className="mt-4 font-serif text-2xl font-semibold sm:text-4xl">
                            Renovação e Pagamento de Subscrição em Kwanzas
                        </h1>
                        <p className="mt-2.5 text-sm text-slate-300 sm:text-base">
                            Para máxima segurança fiscal e emissão imediata da sua fatura-recibo certificada pela AGT, as renovações são efetuadas diretamente no painel da sua empresa ou com acompanhamento comercial via IBAN / Multicaixa.
                        </p>
                    </div>

                    <div className="space-y-6 p-7 sm:p-10">
                        {(fiscalIdentification || email) && (
                            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-slate-800">
                                <p className="font-semibold text-[#072030]">Dados identificados para renovação:</p>
                                <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-xs sm:text-sm">
                                    {fiscalIdentification && (
                                        <span>
                                            <strong>NIF:</strong> {fiscalIdentification}
                                        </span>
                                    )}
                                    {email && (
                                        <span>
                                            <strong>E-mail:</strong> {email}
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="grid gap-4 sm:grid-cols-3">
                            {[
                                {
                                    title: 'Transferência IBAN',
                                    desc: 'BAI, BFA, Millennium Atlântico e BIC em Kwanzas (AOA).',
                                },
                                {
                                    title: 'Multicaixa & Express',
                                    desc: 'Referência Multicaixa ou confirmação rápida com comprovativo.',
                                },
                                {
                                    title: 'Fatura Certificada AGT',
                                    desc: 'Ativação imediata dos utilizadores e emissão de recibo oficial.',
                                },
                            ].map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                                >
                                    <div className="flex items-center gap-2 text-sm font-semibold text-[#072030]">
                                        <FiCheckCircle className="h-4 w-4 shrink-0 text-[#00a5cf]" />
                                        <span>{item.title}</span>
                                    </div>
                                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3.5 border-t border-slate-200 pt-6">
                            <a
                                href={decorateOutboundUrl(SIGESC_ADMIN_LOGIN_URL)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#00a5cf] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0090b5]"
                            >
                                <span>Renovar no Painel SIGESC</span>
                                <FiArrowUpRight className="h-4 w-4" />
                            </a>

                            <a
                                href={buildContextualWhatsAppUrl(whatsappMsg)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                            >
                                <FaWhatsapp className="h-4 w-4" />
                                <span>Enviar comprovativo no WhatsApp</span>
                            </a>

                            <Link
                                href="/prices"
                                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950"
                            >
                                <span>Consultar planos</span>
                                <FiArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
