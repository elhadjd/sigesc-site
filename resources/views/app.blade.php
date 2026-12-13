<!DOCTYPE html>
<html lang="pt-AO">

<head>
    @php
        $ga4Id = config('sigesc.analytics.ga4_id');
        $gscVerification = config('sigesc.analytics.google_site_verification');
        $metaPixelId = config('sigesc.analytics.meta_pixel_id');
    @endphp
    @if ($gscVerification)
        <meta name="google-site-verification" content="{{ $gscVerification }}">
    @endif
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        window.__SIGESC_TRACKING__ = {
            ga4Id: @json($ga4Id),
            metaPixelId: @json($metaPixelId),
        };
        (function () {
            var stored = null;
            try { stored = JSON.parse(localStorage.getItem('sigesc_cookie_consent_v1') || 'null'); } catch (e) {}
            var analyticsGranted = stored && stored.analytics === true ? 'granted' : 'denied';
            var marketingGranted = stored && stored.marketing === true ? 'granted' : 'denied';
            gtag('consent', 'default', {
                analytics_storage: analyticsGranted,
                ad_storage: marketingGranted,
                ad_user_data: marketingGranted,
                ad_personalization: marketingGranted,
                functionality_storage: 'granted',
                security_storage: 'granted',
                wait_for_update: 500
            });
        })();
    </script>
    @if ($ga4Id)
        <script async src="https://www.googletagmanager.com/gtag/js?id={{ $ga4Id }}"></script>
        <script>
            gtag('js', new Date());
            gtag('config', @json($ga4Id), { anonymize_ip: true });
        </script>
    @endif

    <meta charset="utf-8">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="generator" content="SIGESC">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="shortcut icon" href="{{ config('sigesc.favicon_url') }}" type="image/x-icon">
    <link rel="alternate" type="application/rss+xml" title="Blog SIGESC" href="{{ url('/feed.xml') }}">
    <link rel="alternate" type="text/plain" title="LLMs" href="{{ url('/llms.txt') }}">
    <link rel="alternate" type="text/plain" title="LLMs full" href="{{ url('/llms-full.txt') }}">
    <link rel="alternate" type="text/plain" title="AI policy" href="{{ url('/ai.txt') }}">
    <link rel="alternate" type="text/markdown" title="Agents" href="{{ url('/agents.md') }}">
    <link rel="describedby" href="{{ url('/llms.txt') }}">
    <meta name="ai-purpose" content="business-software-angola-agt-certified">
    <meta name="geo.region" content="AO">
    <meta name="geo.placename" content="Luanda, Angola">
    <meta name="language" content="pt-AO">

    {{-- Meta/OG/JSON-LD no HTML inicial (antes de qualquer JS) --}}
    @include('partials.seo-meta')

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,500;600;700&display=swap"
        rel="stylesheet">

    @routes
    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @php
        if (! isset($__inertiaSsrDispatched)) {
            $__inertiaSsrDispatched = true;
            $__inertiaSsrResponse = app(\Inertia\Ssr\Gateway::class)->dispatch($page);
        }
    @endphp

    @if ($__inertiaSsrResponse)
        {{-- React SSR real (quando o processo Node está ativo) --}}
        {!! $__inertiaSsrResponse->body !!}
    @else
        {{-- Fallback SSR-like: conteúdo da BD já no HTML para crawlers --}}
        <div id="app" data-page="{{ json_encode($page) }}">
            @include('partials.seo-prerender')
        </div>
    @endif

    <noscript>
        @include('partials.seo-prerender')
    </noscript>
</body>

</html>
