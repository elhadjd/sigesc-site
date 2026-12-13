import React, { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaFacebook } from 'react-icons/fa6';
import FooterComponent from '@/Components/home/Footer';
import { HeaderComponent } from '@/Components/home/Header';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import { getCookieConsent } from '@/services/analytics';

export default function DownloadThanks(props: { auth?: any; seo?: SeoPayload }) {
    useEffect(() => {
        // Fire LinkedIn Insight Tag only when marketing cookies were explicitly granted
        const consent = getCookieConsent();
        if (!consent?.marketing || typeof window === 'undefined') return;
        const w = window as any;
        w._linkedin_partner_id = '6855762';
        w._linkedin_data_partner_ids = w._linkedin_data_partner_ids || [];
        if (!w._linkedin_data_partner_ids.includes('6855762')) {
            w._linkedin_data_partner_ids.push('6855762');
            if (!w.lintrk) {
                w.lintrk = function (a: any, b: any) {
                    w.lintrk.q.push([a, b]);
                };
                w.lintrk.q = [];
            }
            const script = document.createElement('script');
            script.type = 'text/javascript';
            script.async = true;
            script.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js';
            document.head.appendChild(script);
        }
    }, []);

    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={props.seo}
                    fallbackTitle="Obrigado por escolher o SIGESC | Angola"
                    fallbackDescription="Obrigado por iniciar a utilização do SIGESC. A nossa equipa em Luanda está disponível para apoiar a sua empresa."
                />
                <HeaderComponent auth={props.auth} />

                <main className="bg-[#f4f7fa] py-20 px-4">
                    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12">
                        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#00a5cf] text-2xl font-bold text-white">
                            S
                        </div>
                        <h1 className="font-serif text-3xl font-semibold text-[#072030] sm:text-4xl">
                            Obrigado por escolher o SIGESC!
                        </h1>
                        <p className="mt-3 text-base leading-relaxed text-slate-600">
                            A nossa equipa técnica e comercial em Angola está disponível para apoiar a instalação, configuração das séries fiscais eletrónicas AGT e formação da sua equipa.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Link
                                href="/contact?intent=demo"
                                className="rounded-lg bg-[#00a5cf] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0090b5]"
                            >
                                Pedir apoio na instalação
                            </Link>
                            <Link
                                href="/solutions"
                                className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
                            >
                                Explorar os 19 módulos
                            </Link>
                        </div>

                        <div className="mt-8 border-t border-slate-100 pt-6 text-sm text-slate-500">
                            <p>Acompanhe o SIGESC nas redes oficiais:</p>
                            <div className="mt-3 flex justify-center gap-4 text-lg">
                                <a
                                    href="https://www.facebook.com/Sisgesc"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook SIGESC"
                                    className="text-slate-500 transition hover:text-[#00a5cf]"
                                >
                                    <FaFacebook />
                                </a>
                                <a
                                    href="https://www.instagram.com/sigesc_ao/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram SIGESC"
                                    className="text-slate-500 transition hover:text-[#00a5cf]"
                                >
                                    <FaInstagram />
                                </a>
                                <a
                                    href="https://www.youtube.com/@sigescTech"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="YouTube SIGESC"
                                    className="text-slate-500 transition hover:text-[#00a5cf]"
                                >
                                    <FaYoutube />
                                </a>
                            </div>
                        </div>
                    </div>
                </main>

                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
