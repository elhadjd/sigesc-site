import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import { getCookieConsent, saveCookieConsent } from '@/services/analytics';

export default function CookieConsentBanner() {
    const [visible, setVisible] = useState(false);
    const [customizing, setCustomizing] = useState(false);
    const [analyticsChecked, setAnalyticsChecked] = useState(true);
    const [marketingChecked, setMarketingChecked] = useState(true);

    useEffect(() => {
        const existing = getCookieConsent();
        if (!existing) {
            setVisible(true);
        }
    }, []);

    if (!visible) return null;

    const handleAcceptAll = () => {
        saveCookieConsent({ analytics: true, marketing: true });
        setVisible(false);
    };

    const handleEssentialOnly = () => {
        saveCookieConsent({ analytics: false, marketing: false });
        setVisible(false);
    };

    const handleSaveCustom = () => {
        saveCookieConsent({
            analytics: analyticsChecked,
            marketing: marketingChecked,
        });
        setVisible(false);
    };

    return (
        <aside
            role="region"
            aria-label="Preferências de cookies e privacidade"
            className="fixed inset-x-0 bottom-0 z-[80] border-t border-slate-700/80 bg-[#072030]/95 px-4 py-3.5 text-white shadow-2xl backdrop-blur sm:px-6"
        >
            <div className="mx-auto flex max-w-7xl flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                    <p>
                        <strong className="font-semibold text-white">Privacidade & Cookies:</strong>{' '}
                        Utilizamos cookies essenciais para o funcionamento seguro do portal e, mediante o seu consentimento, cookies analíticos e de atribuição comercial para melhorar a sua experiência no SIGESC. Consulte a nossa{' '}
                        <Link
                            href="/resources/privacy"
                            className="font-semibold text-[#7dd3fc] underline hover:text-white"
                        >
                            Política de Privacidade
                        </Link>
                        .
                    </p>

                    {customizing && (
                        <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-white/15 pt-2.5 text-xs">
                            <label className="inline-flex items-center gap-2 text-slate-300">
                                <input
                                    type="checkbox"
                                    checked
                                    disabled
                                    className="rounded border-slate-500 text-[#00a5cf]"
                                />
                                <span>Essenciais (obrigatórios)</span>
                            </label>
                            <label className="inline-flex cursor-pointer items-center gap-2 text-white">
                                <input
                                    type="checkbox"
                                    checked={analyticsChecked}
                                    onChange={(e) => setAnalyticsChecked(e.target.checked)}
                                    className="rounded border-slate-400 text-[#00a5cf] focus:ring-[#00a5cf]"
                                />
                                <span>Analíticos (Google Analytics 4)</span>
                            </label>
                            <label className="inline-flex cursor-pointer items-center gap-2 text-white">
                                <input
                                    type="checkbox"
                                    checked={marketingChecked}
                                    onChange={(e) => setMarketingChecked(e.target.checked)}
                                    className="rounded border-slate-400 text-[#00a5cf] focus:ring-[#00a5cf]"
                                />
                                <span>Atribuição & Campanha (UTM / Meta)</span>
                            </label>
                        </div>
                    )}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {!customizing ? (
                        <button
                            type="button"
                            onClick={() => setCustomizing(true)}
                            className="rounded-md border border-white/20 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                        >
                            Personalizar
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleSaveCustom}
                            className="rounded-md border border-[#7dd3fc]/60 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                        >
                            Guardar escolha
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleEssentialOnly}
                        className="rounded-md border border-white/25 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                    >
                        Apenas essenciais
                    </button>
                    <button
                        type="button"
                        onClick={handleAcceptAll}
                        className="rounded-md bg-[#00a5cf] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0090b5]"
                    >
                        Aceitar todos
                    </button>
                </div>
            </div>
        </aside>
    );
}
