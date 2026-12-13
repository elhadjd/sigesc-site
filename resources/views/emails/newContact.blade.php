<!DOCTYPE html>
<html lang="pt-AO">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Notificação Comercial SIGESC</title>
    <style>
        body {
            font-family: 'Segoe UI', Arial, sans-serif;
            background-color: #f4f7f9;
            color: #0f202a;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 620px;
            margin: 0 auto;
            background-color: #ffffff;
            border: 1px solid #dbe4ea;
            border-radius: 10px;
            overflow: hidden;
        }
        .header {
            background-color: #072030;
            color: #ffffff;
            padding: 18px 24px;
        }
        .header h1 {
            margin: 0;
            font-size: 18px;
        }
        .content {
            padding: 24px;
        }
        .row {
            margin: 8px 0;
            font-size: 14px;
            line-height: 1.5;
        }
        .label {
            font-weight: 700;
            color: #072030;
        }
        .msg-box {
            margin-top: 14px;
            padding: 14px;
            background-color: #f8fafc;
            border-left: 3px solid #00a5cf;
            font-size: 14px;
            white-space: pre-wrap;
        }
        .footer {
            background-color: #f8fafc;
            color: #64748b;
            padding: 14px 24px;
            font-size: 12px;
            border-top: 1px solid #e2e8f0;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>Novo Lead Comercial — sisgesc.net</h1>
        </div>
        <div class="content">
            <p class="row"><span class="label">Nome:</span> {{ $name ?? '' }} {{ ($surname ?? '') !== '-' ? ($surname ?? '') : '' }}</p>
            <p class="row"><span class="label">E-mail:</span> {{ $email ?? '' }}</p>
            <p class="row"><span class="label">Telefone / WhatsApp:</span> {{ $phone ?? '' }}</p>
            @if (!empty($company_name))
                <p class="row"><span class="label">Empresa:</span> {{ $company_name }}</p>
            @endif
            @if (!empty($nif))
                <p class="row"><span class="label">NIF:</span> {{ $nif }}</p>
            @endif
            @if (!empty($lead_type))
                <p class="row"><span class="label">Tipo de Pedido:</span> {{ strtoupper($lead_type) }}</p>
            @endif
            @if (!empty($product_slug))
                <p class="row"><span class="label">Produto / Módulo:</span> {{ $product_slug }}</p>
            @endif
            @if (!empty($plan_slug))
                <p class="row"><span class="label">Plano:</span> {{ $plan_slug }} {{ !empty($billing_cycle) ? '('.$billing_cycle.')' : '' }}</p>
            @endif
            @if (!empty($utm_source) || !empty($utm_campaign))
                <p class="row"><span class="label">Campanha UTM:</span> {{ $utm_source ?? '-' }} / {{ $utm_medium ?? '-' }} / {{ $utm_campaign ?? '-' }}</p>
            @endif
            @if (!empty($source_url))
                <p class="row"><span class="label">Página de Origem:</span> {{ $source_url }}</p>
            @endif
            <p class="row"><span class="label">Mensagem:</span></p>
            <div class="msg-box">{{ $messages ?? $message ?? '' }}</div>
        </div>
        <div class="footer">
            Pode responder diretamente a este e-mail para contactar {{ $email ?? 'o cliente' }}.
        </div>
    </div>
</body>

</html>
