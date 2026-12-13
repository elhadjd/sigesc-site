@extends('seo.layout')

@section('content')
    @php
        $page = $page ?? [];
        $product = $product ?? [];
        $screenshots = $screenshots ?? ($product['screenshots'] ?? []);
        $headline = $page['headline'] ?? ($product['headline'] ?? ($product['name'] ?? 'Produto SIGESC'));
        $lead = $page['lead'] ?? ($product['lead'] ?? '');
        $sections = $page['sections'] ?? [];
        $links = $page['links'] ?? [];
        $hero = $product['hero_image'] ?? ($screenshots[0]['src'] ?? null);
        $productUrl = $product['product_url'] ?? 'https://sisgesc.net';
    @endphp

    <p class="kicker">{{ $page['kicker'] ?? ($product['kicker'] ?? 'Ecossistema SIGESC Angola') }}</p>
    <h1>{{ $headline }}</h1>
    <p class="excerpt">{{ $lead }}</p>

    @if (!empty($product['primary_cta']['href']))
        <p style="margin:1rem 0 0;font-family:'Segoe UI',sans-serif;">
            <strong>{{ $product['name'] ?? 'SIGESC' }}</strong> ·
            <a href="{{ $product['primary_cta']['href'] }}" rel="noopener">{{ $product['primary_cta']['label'] ?? $productUrl }}</a>
        </p>
    @endif

    @if ($hero)
        <figure style="margin:1.75rem 0 0;">
            <img
                src="{{ $hero }}"
                alt="{{ $screenshots[0]['alt'] ?? ($product['name'] ?? 'SIGESC') }}"
                width="1440"
                height="900"
                style="width:100%;height:auto;border-radius:10px;border:1px solid #d9d2c5;"
            >
            <figcaption style="margin-top:.65rem;font-family:'Segoe UI',sans-serif;color:#64748b;font-size:.9rem;">
                {{ $screenshots[0]['title'] ?? ($product['name'] ?? 'SIGESC') }} — {{ $product['tagline'] ?? '' }}
            </figcaption>
        </figure>
    @endif

    @if (!empty($product['highlights']))
        <section style="margin-top:2rem;">
            <h2>Funcionalidades principais</h2>
            <ul>
                @foreach ($product['highlights'] as $item)
                    <li>{{ $item }}</li>
                @endforeach
            </ul>
        </section>
    @endif

    @if (!empty($screenshots))
        <section style="margin-top:2rem;">
            <h2>Ecrãs reais de {{ $product['name'] ?? 'SIGESC' }}</h2>
            <div style="display:grid;gap:1.25rem;margin-top:1rem;">
                @foreach ($screenshots as $shot)
                    <figure style="margin:0;">
                        <img
                            src="{{ $shot['src'] }}"
                            alt="{{ $shot['alt'] }}"
                            width="1440"
                            height="900"
                            loading="lazy"
                            style="width:100%;height:auto;border-radius:10px;border:1px solid #e2e8f0;"
                        >
                        <figcaption style="margin-top:.5rem;">
                            <strong>{{ $shot['title'] }}</strong> — {{ $shot['summary'] }}
                        </figcaption>
                    </figure>
                @endforeach
            </div>
        </section>
    @endif

    @foreach ($sections as $section)
        <section style="margin-top:2rem;">
            @if (!empty($section['heading']))
                <h2>{{ $section['heading'] }}</h2>
            @endif
            @if (!empty($section['body']))
                <p>{{ $section['body'] }}</p>
            @endif
            @if (!empty($section['items']))
                <ul>
                    @foreach ($section['items'] as $item)
                        <li>{{ $item }}</li>
                    @endforeach
                </ul>
            @endif
            @if (!empty($section['faqs']))
                @foreach ($section['faqs'] as $faq)
                    <h3>{{ $faq['question'] ?? '' }}</h3>
                    <p>{{ $faq['answer'] ?? '' }}</p>
                @endforeach
            @endif
        </section>
    @endforeach

    @if (!empty($links))
        <ul class="card-list" style="margin-top:2rem;">
            @foreach ($links as $link)
                <li>
                    <a href="{{ $link['href'] ?? '#' }}">
                        <h2>{{ $link['label'] ?? $link['href'] }}</h2>
                        @if (!empty($link['description']))
                            <p>{{ $link['description'] }}</p>
                        @endif
                    </a>
                </li>
            @endforeach
        </ul>
    @endif
@endsection
