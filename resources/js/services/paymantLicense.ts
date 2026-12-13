/**
 * Legacy client-side license payment helper retired for security.
 * Subscrições e renovações são processadas diretamente no painel oficial (admin.sisgesc.net)
 * ou através da equipa comercial SIGESC em Angola.
 */
export async function requestSubscriptionRenewalSupport(): Promise<{
    redirectUrl: string;
}> {
    return {
        redirectUrl: '/contact?intent=pricing',
    };
}
