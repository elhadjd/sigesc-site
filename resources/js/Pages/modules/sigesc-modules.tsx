import React from 'react';
import ProductShowcasePage, {
    EcosystemProductPayload,
    SiblingProductItem,
} from '@/Components/ecosystem/ProductShowcasePage';
import { SeoPayload } from '@/Components/seo/SeoHead';
import { User } from '@/types';
import { features } from '@/services/public/veriables';
import { SIGESC_GETTING_STARTED_URL, SIGESC_ADMIN_URL } from '@/services/public/domains';

export default function SigescModuleShowcasePage({
    auth,
    seo,
    moduleName,
    module,
    siblingModules,
}: {
    auth: { user: User | null };
    seo?: SeoPayload;
    moduleName: string;
    module?: EcosystemProductPayload;
    siblingModules?: SiblingProductItem[];
}) {
    // Fallback resolution if rendered without controller module payload
    const fallbackFeature =
        features.find(
            (f) =>
                f.name.toLowerCase() === (moduleName || '').toLowerCase() ||
                f.slug === (moduleName || '').toLowerCase()
        ) || features[0];

    const resolvedProduct: EcosystemProductPayload = module || {
        slug: fallbackFeature.slug,
        name: fallbackFeature.name,
        short_name: fallbackFeature.name,
        sector: fallbackFeature.category,
        badge: fallbackFeature.badge,
        kicker: `Módulo SIGESC Comercial · ${fallbackFeature.category}`,
        tagline: fallbackFeature.desc,
        headline: `${fallbackFeature.name} integrado ao SIGESC Comercial`,
        lead: fallbackFeature.desc,
        description: fallbackFeature.desc,
        product_url: SIGESC_ADMIN_URL,
        browser_host: 'admin.sisgesc.net',
        primary_cta: {
            label: 'Experimentar no SIGESC Comercial',
            href: SIGESC_GETTING_STARTED_URL,
            external: true,
        },
        secondary_cta: {
            label: 'Ver todos os 19 módulos',
            href: '/solutions',
            external: false,
        },
        highlights: fallbackFeature.highlights,
        screenshots: [
            {
                key: fallbackFeature.slug,
                src: fallbackFeature.image,
                title: fallbackFeature.name,
                alt: fallbackFeature.name,
                summary: fallbackFeature.desc,
            },
        ],
        hero_image: fallbackFeature.image,
        capabilities: [],
        integrations: [
            'Integrado nativamente ao ERP SIGESC Comercial (AGT FE/323/AGT/2026)',
        ],
    };

    const resolvedSiblings: SiblingProductItem[] =
        siblingModules && siblingModules.length > 0
            ? siblingModules.map((item) => ({
                  ...item,
                  href: item.href || `/modules/${item.slug}`,
              }))
            : features
                  .filter((f) => f.slug !== resolvedProduct.slug)
                  .slice(0, 4)
                  .map((f) => ({
                      key: f.slug,
                      slug: f.slug,
                      name: f.name,
                      sector: f.category,
                      tagline: f.desc,
                      description: f.desc,
                      href: f.href,
                      image: f.image,
                      badge: f.badge,
                  }));

    return (
        <ProductShowcasePage
            auth={auth}
            seo={seo}
            product={resolvedProduct}
            siblingProducts={resolvedSiblings}
            catalogContext={{
                breadcrumbLabel: 'Soluções & Módulos',
                breadcrumbHref: '/solutions',
                siblingKicker: 'Módulos integrados',
                siblingHeading: 'Explore outros módulos do SIGESC Comercial',
                siblingAllLabel: 'Ver todos os 19 módulos',
                siblingAllHref: '/solutions',
            }}
        />
    );
}
