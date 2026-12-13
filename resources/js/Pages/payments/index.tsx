import React from 'react';
import FooterComponent from '@/Components/home/Footer';
import { HeaderComponent } from '@/Components/home/Header';
import Payment from '@/Components/listPrices/Payment';
import SeoHead, { SeoPayload } from '@/Components/seo/SeoHead';
import { UserLoggedProvider } from '@/contexts/loggedUser';
import { FormStateProvider } from '@/contexts/stateForm';
import { User } from '@/types';

export default function PaymentsPage(props: {
    auth: { user: User };
    local?: string;
    fiscalIdentification?: string;
    email?: string;
    seo?: SeoPayload;
}) {
    return (
        <UserLoggedProvider>
            <FormStateProvider>
                <SeoHead
                    seo={
                        props.seo || {
                            title: 'Renovação de Subscrição | SIGESC Angola',
                            robots: 'noindex,nofollow',
                        }
                    }
                />
                <HeaderComponent auth={props.auth} />
                <main>
                    <Payment
                        email={props.email}
                        fiscalIdentification={props.fiscalIdentification}
                    />
                </main>
                <FooterComponent />
            </FormStateProvider>
        </UserLoggedProvider>
    );
}
