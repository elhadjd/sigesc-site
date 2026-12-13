import { router } from '@inertiajs/react';
import { SIGESC_WHATSAPP_DIGITS } from '@/services/public/domains';

export type AttributionPayload = {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_term?: string;
    utm_content?: string;
    gclid?: string;
    fbclid?: string;
    landing_page?: string;
    referrer?: string;
    captured_at?: string;
};

export type CookieConsentState = {
    essential: true;
    analytics: boolean;
    marketing: boolean;
    updated_at: string;
};

declare global {
    interface Window {
        dataLayer?: Array<Record<string, unknown> | IArguments>;
        gtag?: (...args: any[]) => void;
        fbq?: ((...args: any[]) => void) & {
            callMethod?: (...args: any[]) => void;
            queue?: any[];
            loaded?: boolean;
            version?: string;
            push?: any;
        };
        _fbq?: any;
        __SIGESC_TRACKING__?: {
            ga4Id?: string | null;
            metaPixelId?: string | null;
        };
        __SIGESC_ANALYTICS_BOOTED__?: boolean;
    }
}

const ATTRIBUTION_STORAGE_KEY = 'sigesc_attribution_v1';
const CONSENT_STORAGE_KEY = 'sigesc_cookie_consent_v1';
const UTM_KEYS = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_term',
    'utm_content',
    'gclid',
    'fbclid',
] as const;

const recentDedupeKeys = new Map<string, number>();
let metaPixelBooted = false;

export function getCookieConsent(): CookieConsentState | null {
    if (typeof window === 'undefined') return null;
    try {
        const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (typeof parsed?.analytics === 'boolean' && typeof parsed?.marketing === 'boolean') {
            return {
                essential: true,
                analytics: parsed.analytics,
                marketing: parsed.marketing,
                updated_at: String(parsed.updated_at || ''),
            };
        }
    } catch {
        // Ignore storage read errors in private browsing modes
    }
    return null;
}

export function applyConsentToTrackers(consent: CookieConsentState): void {
    if (typeof window === 'undefined') return;

    const analyticsState = consent.analytics ? 'granted' : 'denied';
    const marketingState = consent.marketing ? 'granted' : 'denied';

    if (typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
            analytics_storage: analyticsState,
            ad_storage: marketingState,
            ad_user_data: marketingState,
            ad_personalization: marketingState,
        });
    }

    if (consent.marketing) {
        maybeBootMetaPixel();
    }
}

export function saveCookieConsent(choices: { analytics: boolean; marketing: boolean }): CookieConsentState {
    const state: CookieConsentState = {
        essential: true,
        analytics: choices.analytics,
        marketing: choices.marketing,
        updated_at: new Date().toISOString(),
    };

    if (typeof window !== 'undefined') {
        try {
            window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
        } catch {
            // Ignore storage write errors
        }
        applyConsentToTrackers(state);
        window.dispatchEvent(new CustomEvent('sigesc:consent-updated', { detail: state }));
    }

    return state;
}

function maybeBootMetaPixel(): void {
    if (typeof window === 'undefined' || metaPixelBooted) return;
    const pixelId = window.__SIGESC_TRACKING__?.metaPixelId?.trim();
    if (!pixelId) return;

    metaPixelBooted = true;
    if (!window.fbq) {
        const n: any = function (...args: any[]) {
            if (n.callMethod) {
                n.callMethod(...args);
            } else {
                n.queue.push(args);
            }
        };
        if (!window._fbq) window._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = '2.0';
        n.queue = [];
        window.fbq = n;

        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://connect.facebook.net/en_US/fbevents.js';
        document.head.appendChild(script);
    }

    window.fbq?.('init', pixelId);
    window.fbq?.('track', 'PageView');
}

export function captureAttributionFromUrl(): AttributionPayload {
    if (typeof window === 'undefined') return {};

    const existing = getStoredAttribution();
    const params = new URLSearchParams(window.location.search);
    const incoming: AttributionPayload = {};
    let hasIncomingUtm = false;

    for (const key of UTM_KEYS) {
        const val = params.get(key)?.trim();
        if (val) {
            incoming[key] = val;
            hasIncomingUtm = true;
        }
    }

    const merged: AttributionPayload = {
        ...existing,
        ...(hasIncomingUtm ? incoming : {}),
        landing_page: existing.landing_page || window.location.pathname + window.location.search,
        referrer: existing.referrer || document.referrer || undefined,
        captured_at: hasIncomingUtm
            ? new Date().toISOString()
            : existing.captured_at || new Date().toISOString(),
    };

    try {
        window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(merged));
    } catch {
        // Ignore storage errors
    }

    return merged;
}

export function getStoredAttribution(): AttributionPayload {
    if (typeof window === 'undefined') return {};
    try {
        const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as AttributionPayload) : {};
    } catch {
        return {};
    }
}

export function decorateOutboundUrl(
    rawUrl: string,
    extraParams?: Record<string, string | undefined>
): string {
    if (!rawUrl) return rawUrl;
    try {
        const isAbsolute = rawUrl.startsWith('http://') || rawUrl.startsWith('https://');
        const base =
            typeof window !== 'undefined' ? window.location.origin : 'https://sisgesc.net';
        const url = new URL(rawUrl, base);

        // Append extra params (like plan / cycle)
        if (extraParams) {
            Object.entries(extraParams).forEach(([k, v]) => {
                if (v && !url.searchParams.has(k)) {
                    url.searchParams.set(k, v);
                }
            });
        }

        // Propagate stored UTMs across *.sisgesc.net domains and internal lead routes
        const attr = getStoredAttribution();
        if (
            url.hostname.endsWith('sisgesc.net') ||
            url.hostname === 'localhost' ||
            url.hostname === '127.0.0.1'
        ) {
            for (const key of UTM_KEYS) {
                const val = attr[key];
                if (val && !url.searchParams.has(key)) {
                    url.searchParams.set(key, val);
                }
            }
        }

        return isAbsolute ? url.toString() : url.pathname + url.search + url.hash;
    } catch {
        return rawUrl;
    }
}

export function buildContextualWhatsAppUrl(message: string): string {
    const attr = getStoredAttribution();
    const campaignTag = attr.utm_campaign
        ? ` [Campanha: ${attr.utm_campaign}]`
        : attr.utm_source
          ? ` [Origem: ${attr.utm_source}]`
          : '';
    return `https://wa.me/${SIGESC_WHATSAPP_DIGITS}?text=${encodeURIComponent(
        `${message}${campaignTag}`
    )}`;
}

export function trackEvent(
    eventName: string,
    params: Record<string, unknown> = {},
    dedupeKey?: string,
    dedupeWindowMs = 2500
): void {
    if (typeof window === 'undefined') return;

    const now = Date.now();
    const key = dedupeKey || `${eventName}:${JSON.stringify(params)}`;
    const lastFired = recentDedupeKeys.get(key);
    if (lastFired && now - lastFired < dedupeWindowMs) {
        return;
    }
    recentDedupeKeys.set(key, now);

    const attr = getStoredAttribution();
    const enrichedParams: Record<string, unknown> = {
        page_path: window.location.pathname,
        ...(attr.utm_source ? { utm_source: attr.utm_source } : {}),
        ...(attr.utm_medium ? { utm_medium: attr.utm_medium } : {}),
        ...(attr.utm_campaign ? { utm_campaign: attr.utm_campaign } : {}),
        ...params,
    };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
        event: eventName,
        ...enrichedParams,
    });

    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, enrichedParams);
    }

    const consent = getCookieConsent();
    if (consent?.marketing && typeof window.fbq === 'function') {
        if (eventName === 'view_product') {
            window.fbq('track', 'ViewContent', {
                content_name: params.product_name || params.product_slug,
                content_ids: [params.product_slug || 'sigesc'],
                content_type: 'product',
                currency: 'AOA',
            });
        } else if (eventName === 'generate_lead') {
            window.fbq('track', 'Lead', {
                content_name: params.lead_type || 'contact',
                content_category: params.product_slug || 'sigesc',
                currency: 'AOA',
            });
        } else if (eventName === 'whatsapp_click') {
            window.fbq('track', 'Contact', {
                content_name: params.product_slug || window.location.pathname,
            });
        } else if (eventName === 'begin_trial_click') {
            window.fbq('track', 'InitiateCheckout', {
                content_name: params.plan_slug || params.product_slug || 'trial',
                currency: 'AOA',
            });
        }
    }
}

export function initSigescAnalytics(): void {
    if (typeof window === 'undefined' || window.__SIGESC_ANALYTICS_BOOTED__) return;
    window.__SIGESC_ANALYTICS_BOOTED__ = true;

    captureAttributionFromUrl();

    const storedConsent = getCookieConsent();
    if (storedConsent) {
        applyConsentToTrackers(storedConsent);
    }

    // Track subsequent Inertia SPA navigations without duplicating initial server load
    let initialLoadSkipped = false;
    router.on('navigate', (event) => {
        captureAttributionFromUrl();
        if (!initialLoadSkipped) {
            initialLoadSkipped = true;
            return;
        }
        const url = event.detail?.page?.url || window.location.pathname + window.location.search;
        trackEvent(
            'page_view',
            {
                page_location: window.location.href,
                page_path: url,
                page_title: document.title,
            },
            `spa_pageview:${url}`,
            1200
        );

        const consent = getCookieConsent();
        if (consent?.marketing && typeof window.fbq === 'function') {
            window.fbq('track', 'PageView');
        }
    });

    // Global delegated tracking for WhatsApp, Demo, Partnership & Trial CTAs
    document.addEventListener(
        'click',
        (ev) => {
            const target = ev.target as HTMLElement | null;
            const anchor = target?.closest?.('a') as HTMLAnchorElement | null;
            if (!anchor) return;

            const href = anchor.getAttribute('href') || '';
            const label = (anchor.textContent || anchor.getAttribute('aria-label') || '')
                .trim()
                .slice(0, 80);

            if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
                trackEvent('whatsapp_click', {
                    cta_label: label || 'WhatsApp',
                    destination: href,
                });
            } else if (href.includes('/getting-started')) {
                trackEvent('begin_trial_click', {
                    cta_label: label || 'Trial',
                    destination: href,
                });
            } else if (href.includes('intent=demo')) {
                trackEvent('request_demo_click', {
                    cta_label: label || 'Demo',
                    destination: href,
                });
            } else if (href.includes('intent=partner') || href.includes('intent=freelancer')) {
                trackEvent('partner_cta_click', {
                    cta_label: label || 'Parceria',
                    destination: href,
                });
            }
        },
        { capture: true }
    );
}
