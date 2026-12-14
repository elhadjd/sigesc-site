import React from 'react';
import { Helmet } from 'react-helmet';

export type SeoPayload = {
    title?: string;
    description?: string;
    keywords?: string | null;
    canonical?: string;
    og_type?: string;
    og_image?: string;
    robots?: string;
    twitter_card?: string;
    agt_certification_number?: string;
    geo_links?: Array<{ rel?: string; href?: string; type?: string; title?: string }>;
    pagination_links?: Array<{ rel?: string; href?: string }>;
    json_ld?: Array<Record<string, unknown>>;
    article?: {
        published_time?: string;
        modified_time?: string;
        author?: string;
        section?: string;
        tags?: string[];
    };
};

type Props = {
    seo?: SeoPayload | null;
    fallbackTitle?: string;
    fallbackDescription?: string;
};

/**
 * Client-side SEO mirror. Server already injects the same tags in Blade
 * for crawlers; this keeps Inertia client navigations consistent.
 */
export default function SeoHead({ seo, fallbackTitle, fallbackDescription }: Props) {
    const title = seo?.title || fallbackTitle || 'SIGESC';
    const description = seo?.description || fallbackDescription || '';
    const isNoIndex = Boolean(seo?.robots && seo.robots.toLowerCase().includes('noindex'));

    return (
        <Helmet>
            <title>{title}</title>
            {description && <meta name="description" content={description} />}
            {seo?.keywords && <meta name="keywords" content={seo.keywords} />}
            {seo?.robots && <meta name="robots" content={seo.robots} />}
            {!isNoIndex && seo?.canonical && <link rel="canonical" href={seo.canonical} />}
            {!isNoIndex && seo?.canonical && <link rel="alternate" hrefLang="pt-AO" href={seo.canonical} />}
            {!isNoIndex && seo?.canonical && <link rel="alternate" hrefLang="pt" href={seo.canonical} />}
            {!isNoIndex && seo?.canonical && <link rel="alternate" hrefLang="x-default" href={seo.canonical} />}
            {(seo?.pagination_links || []).map((link) => (
                link.rel && link.href ? <link key={`page-${link.rel}-${link.href}`} rel={link.rel} href={link.href} /> : null
            ))}
            <meta property="og:site_name" content="SIGESC" />
            <meta property="og:locale" content="pt_AO" />
            <meta property="og:title" content={title} />
            {description && <meta property="og:description" content={description} />}
            {seo?.og_image && <meta property="og:image" content={seo.og_image} />}
            {seo?.og_image && <meta property="og:image:alt" content={title} />}
            {seo?.og_type && <meta property="og:type" content={seo.og_type} />}
            {seo?.canonical && <meta property="og:url" content={seo.canonical} />}
            {seo?.article?.published_time && (
                <meta property="article:published_time" content={seo.article.published_time} />
            )}
            {seo?.article?.author && (
                <meta property="article:author" content={seo.article.author} />
            )}
            {seo?.article?.section && (
                <meta property="article:section" content={seo.article.section} />
            )}
            <meta name="twitter:card" content={seo?.twitter_card || 'summary_large_image'} />
            <meta name="twitter:title" content={title} />
            {description && <meta name="twitter:description" content={description} />}
            {seo?.og_image && <meta name="twitter:image" content={seo.og_image} />}
            <meta name="geo.region" content="AO" />
            <meta name="language" content="pt-AO" />
            <meta
                name="agt:certification"
                content={seo?.agt_certification_number || 'FE/323/AGT/2026'}
            />
            {(seo?.geo_links || []).map((link) => (
                <link
                    key={`${link.rel}-${link.href}`}
                    rel={link.rel || 'alternate'}
                    href={link.href}
                    type={link.type}
                    title={link.title}
                />
            ))}
            {(seo?.json_ld || []).map((block, index) => (
                <script key={index} type="application/ld+json">
                    {JSON.stringify(block)}
                </script>
            ))}
        </Helmet>
    );
}
