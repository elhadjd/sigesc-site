@php
    $seo = $page['props']['seo'] ?? null;
    $siteBase = rtrim((string) (config('sigesc.site_url') ?: config('app.url')), '/');
@endphp

@if (is_array($seo))
    @php
        $seoTitle = $seo['title'] ?? 'SIGESC';
        $seoDescription = $seo['description'] ?? '';
        $seoRobots = (string) ($seo['robots'] ?? 'index,follow');
        $isNoIndex = str_contains(strtolower($seoRobots), 'noindex');
        $seoCanonical = $seo['canonical'] ?? ($siteBase.'/'.ltrim(request()->path(), '/'));
        $seoCanonical = rtrim($seoCanonical, '/') ?: $siteBase;
        $rawImage = $seo['og_image'] ?? config('sigesc.social_og_image', $siteBase.'/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png');
        $seoImage = \Illuminate\Support\Str::startsWith((string) $rawImage, ['http://', 'https://'])
            ? $rawImage
            : $siteBase.'/'.ltrim((string) $rawImage, '/');
    @endphp
    <title>{{ $seoTitle }}</title>
    <meta name="description" content="{{ $seoDescription }}">
    @if (!empty($seo['keywords']))
        <meta name="keywords" content="{{ $seo['keywords'] }}">
    @endif
    <meta name="robots" content="{{ $seoRobots }}">
    @if (!$isNoIndex)
        <link rel="canonical" href="{{ $seoCanonical }}">
        <link rel="alternate" hreflang="pt-AO" href="{{ $seoCanonical }}">
        <link rel="alternate" hreflang="pt" href="{{ $seoCanonical }}">
        <link rel="alternate" hreflang="x-default" href="{{ $seoCanonical }}">
    @endif
    @foreach ($seo['pagination_links'] ?? [] as $pageLink)
        @if (!empty($pageLink['rel']) && !empty($pageLink['href']))
            <link rel="{{ $pageLink['rel'] }}" href="{{ $pageLink['href'] }}">
        @endif
    @endforeach

    <meta property="og:site_name" content="{{ $seo['site_name'] ?? 'SIGESC' }}">
    <meta property="og:type" content="{{ $seo['og_type'] ?? 'website' }}">
    <meta property="og:title" content="{{ $seoTitle }}">
    <meta property="og:description" content="{{ $seoDescription }}">
    <meta property="og:url" content="{{ $seoCanonical }}">
    <meta property="og:image" content="{{ $seoImage }}">
    <meta property="og:image:width" content="1440">
    <meta property="og:image:height" content="900">
    <meta property="og:image:alt" content="{{ $seoTitle }}">
    <meta property="og:locale" content="{{ $seo['locale'] ?? 'pt_AO' }}">

    @if (($seo['og_type'] ?? null) === 'article' && !empty($seo['article']))
        <meta property="article:published_time" content="{{ $seo['article']['published_time'] ?? '' }}">
        <meta property="article:modified_time" content="{{ $seo['article']['modified_time'] ?? '' }}">
        <meta property="article:author" content="{{ $seo['article']['author'] ?? '' }}">
        <meta property="article:section" content="{{ $seo['article']['section'] ?? '' }}">
        @foreach ($seo['article']['tags'] ?? [] as $tag)
            <meta property="article:tag" content="{{ $tag }}">
        @endforeach
    @endif

    <meta name="twitter:card" content="{{ is_string($seo['twitter_card'] ?? null) ? $seo['twitter_card'] : 'summary_large_image' }}">
    <meta name="twitter:title" content="{{ $seoTitle }}">
    <meta name="twitter:description" content="{{ $seoDescription }}">
    <meta name="twitter:image" content="{{ $seoImage }}">

    @foreach ($seo['geo_links'] ?? [] as $geoLink)
        <link
            rel="{{ $geoLink['rel'] ?? 'alternate' }}"
            href="{{ $geoLink['href'] ?? '#' }}"
            @if (!empty($geoLink['type'])) type="{{ $geoLink['type'] }}" @endif
            @if (!empty($geoLink['title'])) title="{{ $geoLink['title'] }}" @endif
        >
    @endforeach

    <meta name="geo.region" content="AO">
    <meta name="geo.placename" content="Angola">
    <meta name="language" content="pt-AO">
    <meta name="agt:certification" content="{{ $seo['agt_certification_number'] ?? config('sigesc.agt_certification.number', 'FE/323/AGT/2026') }}">

    @foreach ($seo['json_ld'] ?? [] as $block)
        <script type="application/ld+json">{!! json_encode($block, JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES) !!}</script>
    @endforeach
@else
    @php
        $fallbackCert = config('sigesc.agt_certification.number', 'FE/323/AGT/2026');
        $fallbackImg = config('sigesc.social_og_image', $siteBase.'/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png');
        $fallbackPath = trim(request()->path(), '/');
        $fallbackCanonical = $fallbackPath === '' ? $siteBase : $siteBase.'/'.$fallbackPath;
    @endphp
    <meta name="keywords"
        content="SIGESC, software certificado AGT {{ $fallbackCert }}, faturação eletrónica Angola, software de gestão comercial Angola, ERP Angola, PDV, controlo de stock, SAF-T AO" />
    <meta name="robots" content="{{ $fallbackPath === '' ? 'index,follow' : 'noindex,nofollow' }}" />
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="SIGESC">
    <meta property="og:locale" content="pt_AO">
    @if ($fallbackPath === '')
        <link rel="canonical" href="{{ $fallbackCanonical }}" />
        <link rel="alternate" hreflang="pt-AO" href="{{ $fallbackCanonical }}" />
        <link rel="alternate" hreflang="pt" href="{{ $fallbackCanonical }}" />
        <link rel="alternate" hreflang="x-default" href="{{ $fallbackCanonical }}" />
    @endif
    <meta property="og:url" content="{{ $fallbackCanonical }}">
    <meta property="og:title" content="SIGESC — Software de Faturação Certificado AGT {{ $fallbackCert }} em Angola" />
    <meta property="og:image" content="{{ $fallbackImg }}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="{{ $fallbackImg }}" />
    <meta name="description"
        content="O SIGESC é o software de gestão comercial e faturação eletrónica certificado pela AGT ({{ $fallbackCert }}) para empresas em Angola. PDV, stock, finanças, RH (IRT/INSS) e ecossistema integrado.">
    <title>SIGESC — Software de Faturação Certificado AGT {{ $fallbackCert }} em Angola</title>
@endif
