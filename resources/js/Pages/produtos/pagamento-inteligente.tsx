import React from 'react';
import ProductShowcasePage, {
    EcosystemProductPayload,
    SiblingProductItem,
} from '@/Components/ecosystem/ProductShowcasePage';
import { SeoPayload } from '@/Components/seo/SeoHead';
import { User } from '@/types';

export default function PagamentoInteligenteProductPage(props: {
    auth: { user: User | null };
    seo?: SeoPayload;
    product: EcosystemProductPayload;
    siblingProducts?: SiblingProductItem[];
}) {
    return <ProductShowcasePage {...props} />;
}
