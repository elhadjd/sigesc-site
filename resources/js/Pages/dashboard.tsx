import React from 'react';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import { HeaderComponent } from '../Components/home/Header';
import { Demonstration } from '@/Components/home/Demonstration';
import FooterComponent from '@/Components/home/Footer';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import { User } from '@/types';

export default function DashboardPage(props: {
    auth: { user: User | null };
    seo?: SeoPayload;
}) {
    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={props.seo}
                    fallbackTitle="SIGESC — Software de Faturação Certificado AGT FE/323/AGT/2026 e Ecossistema de Gestão em Angola"
                    fallbackDescription="ERP SIGESC Comercial certificado pela AGT (FE/323/AGT/2026) com Faturação Eletrónica, PDV, Restauração, IA Copilot, WhatsApp Inbox e ecossistema completo em Angola."
                />
                <div className="relative min-h-screen bg-white">
                    <HeaderComponent auth={props.auth as any} />
                    <Demonstration auth={props.auth as any} />
                    <FooterComponent />
                </div>
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
