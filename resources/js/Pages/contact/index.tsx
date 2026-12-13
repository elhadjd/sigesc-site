import React from 'react';
import Contacts, { ContactPrefill } from '@/Components/contact';
import FooterComponent from '@/Components/home/Footer';
import { HeaderComponent } from '@/Components/home/Header';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import { SIGESC_AGT_CERT_NUMBER } from '@/services/public/domains';
import { User } from '@/types';

export default function ContactPage(props: {
    auth: { user: User };
    local?: string;
    seo?: SeoPayload;
    prefill?: ContactPrefill;
}) {
    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={props.seo}
                    fallbackTitle="Contacto & Demonstração | SIGESC Angola"
                    fallbackDescription="Fale com a equipa comercial do SIGESC em Luanda, Angola. Agende uma demonstração dos 8 produtos, peça proposta em Kwanzas ou candidate-se a parceiro."
                />

                <HeaderComponent auth={props.auth} />

                <main className="bg-[#f4f7fa]">
                    <section className="bg-[#072030] py-14 text-white sm:py-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                                Contacto Comercial & Suporte · AGT {SIGESC_AGT_CERT_NUMBER}
                            </p>
                            <h1 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                                Agende uma demonstração ou fale com a equipa SIGESC em Angola
                            </h1>
                            <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
                                Apoiamos PME, grandes empresas, clínicas, escolas, hotéis e parceiros revendedores na implementação rápida e certificada do ecossistema SIGESC.
                            </p>
                        </div>
                    </section>

                    <div className="py-10 sm:py-14">
                        <Contacts compact={false} auth={props.auth} prefill={props.prefill} />
                    </div>
                </main>

                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
