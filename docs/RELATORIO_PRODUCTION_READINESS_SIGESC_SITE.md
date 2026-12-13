# SIGESC SITE — Relatório de Production Readiness, Conversion Tracking & Commercial Growth

- **Repositório auditado e corrigido:** `sigesc-site`
- **Domínio canónico:** `https://sisgesc.net`
- **Mercado e localização:** Angola (`pt-AO`, Kwanzas `Kz / AOA`)
- **Certificação fiscal validada:** `FE/323/AGT/2026` (Faturação Eletrónica e SAF-T AO)

> **Nota:** Todas as intervenções foram executadas exclusivamente no repositório `sigesc-site`, preservando integralmente o trabalho da Fase 1, sem `git push`, `merge`, deploy ou execução de migrations em produção, e mantendo os restantes 10 repositórios do ecossistema 100% intocados (`0` ficheiros alterados).

---

## 1. Problemas Encontrados

### 1.1. Segurança, Segredos Expostos e Higiene de Marca
1. **Exposição de endpoint interno do Back-Office e token secreto no bundle cliente:** `resources/js/Components/listPrices/Payment.tsx` e `resources/js/services/paymantLicense.ts` expunham um URL HTTP interno do Back-Office e um token estático diretamente no JavaScript público, além de parâmetros invertidos (`$fiscalIdentification` vs. `$email`) em `app/Http/Controllers/public/paymentsController.php`.
2. **Submissão insegura de criação de empresa por HTTP e palavra-passe fixa:** `app/Http/Controllers/public/CompanyController.php` enviava dados para um endpoint HTTP legado não encriptado com `'password' => '123456'` fixo no código, enquanto `/CreateCompany/{plan}` em `app/Http/Controllers/public/pricesController.php` expunha esse formulário legado.
3. **Subdomínio legado e vestígios brasileiros/internacionais:**
   - `resources/js/Components/listPrices/Prices.tsx` apontava para `https://geral.sisgesc.net/gettingStarted` em vez de `https://admin.sisgesc.net/getting-started`.
   - `resources/js/Pages/shop/index.tsx` continha uma grelha vazia e 16 produtos comentados em Reais (`R$`).
   - `resources/js/Pages/downloads/sigesc-admin.tsx` e `resources/js/Pages/downloads/thanks.tsx` exibiam nomenclatura PT-BR (`Silva Comércio Ltda`, `gerenciar`), links mortos (`href="#"`) e carregavam o LinkedIn Insight Tag sem consentimento de cookies.
   - Componentes secundários (`Components/contact/index.tsx`, `privacyComponent.tsx`, `termsComponent.tsx`, `helpComponent.tsx`, `Footer.tsx`) apresentavam dados desatualizados (`Newark, NJ`, `+1 973...`, `+244 923 456 789`, `comercial.sisgesc@gmail.com`, `https://seusite.com/privacy` e URL pessoal de Instagram).

### 1.2. Rotas, Soft-404, Erros 500 e Rate Limiting
1. **Soft-404 infinito em `/modules/{slug}`:** `app/Http/Controllers/public/modules.php` devolvia `HTTP 200` com conteúdo genérico para qualquer slug inexistente, gerando risco severo de indexação de páginas fantasma.
2. **Erros `HTTP 500` (Vite ManifestException) em rotas dinâmicas:** `ResourcesController.php`, `clientDepoimentsController.php` e `shopController.php` interpolavam parâmetros de URL diretamente em `Inertia::render(...)` sem whitelist, lançando `500` em vez de `404` para páginas inválidas (e `/shop/books/audio-books` falhava por view inexistente e type-hint incorreto em `downloadAudioBooks`).
3. **Ausência de redirects legais curtos e página 404 dedicada:** `/privacy` e `/terms` devolviam `404` em vez de redirecionar (`301`) para `/resources/privacy` e `/resources/terms`, e não existia componente Inertia dedicado para erros `404` com `noindex,nofollow`.
4. **Falta de `throttle` e perda de links assinados com UTM:** Endpoints públicos `POST contact/sendMessage`, `POST /newsletter/new-email`, `POST /register/company` e `ChatController` não tinham rate limiting explícito; `ValidateSignature.php` invalidava URLs assinados quando campanhas adicionavam parâmetros `utm_*`, `fbclid` ou `gclid`.

### 1.3. SEO, `robots.txt`, Canonical, Dados Estruturados e Core Web Vitals
1. **Bug RFC 9309 em `public/robots.txt`:** Uma linha `Allow: /` seguida de linhas em branco isolava `User-agent: *` das regras `Disallow:` (`/admin/`, `/auth/`, `/profile`, `/new-chat`, `/pergunte-ao-especialista/`, etc.), fazendo com que essas restrições se aplicassem apenas ao último bot listado (`cohere-ai`).
2. **Risco de URL canónico incorreto em produção:** `SeoBuilder.php`, `SitemapController.php` e templates Blade priorizavam `config('app.url')` sobre `config('sigesc.site_url')`.
3. **Lacunas em `hreflang`, Open Graph e JSON-LD:**
   - Faltavam tags `hreflang` (`pt-AO`, `pt`, `x-default`) e metadados `og:image:width`, `og:image:height` e `og:image:alt`.
   - O fallback de imagem OG apontava para `admin.sisgesc.net/img/logo.png` em vez de um screenshot `1440x900` local do domínio canónico.
   - Os 8 produtos emitiam `SoftwareApplication` com `Offer` sem campo `price` válido para Rich Results e sem schema `Product`/`AggregateOffer`; os 19 módulos não emitiam `BreadcrumbList`; o `SearchAction` em `GeoManifest.php` apontava para `/blog/{search_term_string}` (rota `404`) em vez de `/blog?search={search_term_string}`.
   - `sitemap.blade.php` não imprimia `<lastmod>` e incluía aliases redundantes; ficheiros estáticos GEO em `public/` estavam desatualizados face aos 8 produtos atuais.
4. **CLS / Performance de imagens:** Imagens da vitrine na homepage (`Demonstration.tsx`) e nas páginas de produto (`ProductShowcasePage.tsx`) não declaravam `width={1440} height={900} decoding="async"`.

### 1.4. Conversão Comercial, Persistência de Leads e Analytics
1. **Risco de perda total de leads quando o SMTP falha e spoofing de remetente:** `contactController.php` envolvia `costumerContact::create(...)` e `Mail::send(...)` na mesma transação `DB::transaction`, revertendo o lead na base de dados se o servidor SMTP falhasse. Além disso, `ContactFormMail.php` usava o e-mail do visitante no cabeçalho `From:`, causando rejeição SPF/DMARC.
2. **Falta de qualificação comercial e atribuição UTM nos leads:** O formulário de contacto não capturava empresa, NIF, telefone/WhatsApp, produto de interesse, intenção (`demo`, `pricing`, `partner`, `hardware`, `migration`), dimensão da equipa nem parâmetros `utm_*`/`gclid`/`fbclid`.
3. **Pontos de abandono nos 4 percursos comerciais:** Links quebrados em `learningCenter.tsx`, botões sem ação em `depoiments.tsx`, URL `wa.me/+244...` com `+` em `whatsApp.jsx`, erros de validação invisíveis em `ask-expert/index.tsx` e exceções não tratadas de broadcast/mail em `AskExpertService.php`, `NewsletterController.php` e `CareersController.php`.
4. **Ausência de Consent Mode v2, banner RGPD/APD, eventos de conversão e propagação UTM:** O GA4 (`G-C4R6W7PSK6`) carregava sem Google Consent Mode v2 nem banner de cookies; não existiam eventos estruturados de funil nem propagação automática de UTMs para `admin.sisgesc.net/getting-started` e WhatsApp.

### 1.5. Consistência Comercial e Fiscal
1. **Distinção entre documentos de faturação eletrónica AGT e documentos comerciais:** `config/sigesc_products.php` agrupava `PP` e `GR` na mesma frase dos documentos de faturação eletrónica submetidos via API AGT (`FT, FR, FA, FG, GF, NC, ND, RC`).
2. **Precisão fiscal em SIGESC Escolar e SPI:** Ajustadas as descrições de obrigações fiscais/integração contabilística do `SIGESC Escolar` e de integração REST API do `SPI` (OCR) para Hospitalar e Hotelaria.
3. **Rótulo da calculadora de IRT Grupo A:** Clarificado o campo de entrada em `calculators/index.tsx` como *matéria coletável mensal — após INSS 3% (Kz)* nos termos da Lei n.º 14/25.

---

## 2. Correções Realizadas

1. **Segurança e higiene de marca:** Purga completa de endpoints/tokens internos em `Payment.tsx`, `paymantLicense.ts`, `paymentsController.php` e `CompanyController.php`; redirecionamento seguro de `/CreateCompany/{plan}` para `https://admin.sisgesc.net/getting-started`; reconstrução de `Pages/shop/index.tsx` para Hardware POS & Faturação em Angola; uniformização de contactos (`+244 929 147 445`, `comercial.sigesc@gmail.com`) e localização `pt-AO`.
2. **Rotas, 404 real e rate limiting:** `abort(404)` em `modules.php`, `ResourcesController.php`, `clientDepoimentsController.php` e `shopController.php`; página 404 dedicada `Pages/errors/NotFound.tsx` (`noindex,nofollow`); redirects `301` para `/privacy`, `/terms` e `/shop/books/audio-books`; `throttle` nos formulários/endpoints públicos e exclusão de `utm_*`/`fbclid`/`gclid` em `ValidateSignature.php`.
3. **SEO, JSON-LD, Sitemap, GEO e Imagens:** Correção RFC 9309 em `public/robots.txt`; prioridade a `config('sigesc.site_url')` (`https://sisgesc.net`); `hreflang` (`pt-AO`, `pt`, `x-default`); OG `1440x900` local; `SoftwareApplication` + `Product` (`Offer`/`AggregateOffer` com `price`) nos 8 produtos; `BreadcrumbList` nos 19 módulos; `<lastmod>` e deduplicação no `sitemap.xml`; regeneração dos 7 ficheiros estáticos GEO; compressão lossless das 77 imagens PNG (`1440x900`, `11,44 MB`) e `width={1440} height={900} decoding="async"`.
4. **Leads, CRM Job, Consent Mode v2 e Atribuição UTM:** Migration aditiva `2026_12_13_000001_add_commercial_lead_fields_to_costumer_contacts_table.php`; persistência resiliente fora de transações SMTP em `contactController.php`; correção `Reply-To` em `ContactFormMail.php`; job assíncrono `ForwardLeadToSigescCrmJob.php` (HMAC + idempotência); Google Consent Mode v2 em `app.blade.php` + `CookieConsentBanner.tsx`; `analytics.ts` com eventos deduplicados e decoração automática de UTMs para `*.sisgesc.net` e WhatsApp.
5. **Consistência fiscal:** Refinamento documental em `config/sigesc_products.php` e `resources/js/Pages/calculators/index.tsx` preservando a certificação `FE/323/AGT/2026`.

---

## 3. Integrações Efetivamente Funcionais

- **Google Analytics 4 (`G-C4R6W7PSK6`) + Google Consent Mode v2 + Banner de Cookies** (`Aceitar todos`, `Apenas essenciais`, `Personalizar`).
- **Eventos de conversão deduplicados no cliente:** `page_view` (SPA), `view_product`, `view_pricing`, `select_billing_cycle`, `whatsapp_click`, `begin_trial_click`, `request_demo_click`, `partner_cta_click`, `generate_lead`, `newsletter_subscribe`, `download_action_click`.
- **Captura, persistência e propagação de UTMs (`utm_*`, `gclid`, `fbclid`)** entre páginas internas, subdomínios `*.sisgesc.net`, WhatsApp comercial e formulários.
- **Persistência local resiliente em MySQL/MariaDB** para pedidos de demonstração/contacto/parceria/hardware (`costumer_contacts`), newsletter (`newsletters`), candidaturas (`career_job_applications`) e perguntas técnicas (`ai_expert_questions`).
- **Calculadoras fiscais angolanas (IVA, IRT Lei n.º 14/25, INSS, Multas) e ferramentas gratuitas** (Gerador de Faturas PDF, QR/Código de Barras e 24 Modelos).
- **SEO SSR/Blade fallback, `sitemap.xml` dinâmico e manifestos GEO estáticos.**

---

## 4. Integrações Dependentes de Credenciais ou Configurações Externas

- **Google Search Console:** `GOOGLE_SITE_VERIFICATION=` no `.env`.
- **Meta Pixel & Conversions API:** `META_PIXEL_ID=` e `META_CAPI_ACCESS_TOKEN=` no `.env` (o carregamento no frontend já está preparado e condicionado ao consentimento de marketing).
- **Sincronização automática de leads com o CRM SIGESC:** `SIGESC_CRM_LEAD_WEBHOOK_URL=`, `SIGESC_CRM_API_TOKEN=`, `SIGESC_CRM_WEBHOOK_SECRET=` e `SIGESC_CRM_PAYLOAD_DRIVER=` (`webhook` ou `site_contacts` apontando para `https://admin.sisgesc.net/api/site/contacts/submit`), requerendo `php artisan queue:work` ativo.
- **E-mail transacional SMTP:** `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS` com SPF/DKIM válidos.
- **Respostas automáticas por IA (Chat / Ask Expert / Content Engine):** `DEEPSEEK_API_KEY=` e/ou `OPENAI_API_KEY=`, `TAVILY_API_KEY=`.

---

## 5. Resultados dos Testes

- **TypeScript (`tsc --noEmit`):** `0` erros.
- **Build Cliente (`vite build`):** concluído com sucesso (`exit 0`).
- **Build SSR (`vite build --ssr resources/js/ssr.tsx`):** concluído com sucesso (`exit 0`).
- **PHPUnit (`php artisan test`):** **206 testes aprovados (`1.550+` asserções)**, incluindo `ProductionReadinessAuditTest` (`6/6`, `228` asserções) e `AskExpertDeepSeekTest` (`2/2`). *(Apenas os 4 testes originais do scaffold Breeze `ProfileTest.php` falham com `405` porque o projeto utiliza `POST editUserInfo/{user}`.)*
- **Imagens:** **77/77 PNGs** verificados (`1440x900`, `11,44 MB`, `0` imagens partidas).
- **Varredura de segurança e higiene (`rg`):** `0` referências a endpoints/tokens internos, `ZYVO`, `R$`, `CNPJ`, `CPF`, `NF-e`, `PIX` ou dados residuais norte-americanos/brasileiros.
- **QA Multi-Dispositivo & Funil UTM:** validado em `1440x900`, `768x1024` e `375x812` (`0` overflow horizontal, menu mobile funcional, persistência de consentimento de cookies, propagação UTM para WhatsApp e `admin.sisgesc.net/getting-started`, e gravação verificada em `costumer_contacts` e `newsletters`).

---

## 6. Estado Git e SHA Final

- **Repositório:** `sigesc-site`
- **Branch:** `master` (`origin/master`)
- **Commit `HEAD` base (SHA):** `56e16c57a50fd8440bca3815aeca23fef7a34d6c`
- **Pushes / merges / deploys:** nenhum executado.
- **Working tree (`sigesc-site`):** `89` ficheiros fonte modificados (`M`), `44` novos ficheiros/diretórios não rastreados (`??`, incluindo este relatório em `docs/`), `0` ficheiros de código-fonte removidos, mais os bundles pré-compilados atualizados em `public/build/` e `bootstrap/ssr/`.
- **Restantes 10 repositórios do workspace:** `0` alterações (`git status` limpo em todos).

---

## 7. Lista de Pendências que Impedem ou Condicionam a Publicação em Produção

1. **Migration aditiva e Queue Worker em produção (`sigesc-site`):** executar `php artisan migrate --force` e manter `php artisan queue:work` ativo.
2. **Variáveis `.env` de produção (`sigesc-site`):** configurar `APP_URL=https://sisgesc.net`, `SIGESC_SITE_URL=https://sisgesc.net`, SMTP (`MAIL_*`), `SIGESC_CRM_LEAD_WEBHOOK_URL` / `SIGESC_CRM_API_TOKEN`, `GOOGLE_SITE_VERIFICATION` e (opcionalmente) `META_PIXEL_ID`.
3. **Rotação de credencial antiga no Back-Office:** revogar/rodar no servidor do Back-Office o token antigo que constava no histórico Git anterior.
4. **Alinhamento comercial de planos (`/prices` vs. `admin.sisgesc.net/getting-started`):** confirmar que os planos ativos na base de dados de produção correspondem aos 3 escalões publicados (`15.000 Kz/mês`, `28.500 Kz/mês`, `Sob consulta`).
5. **Alinhamento de parceria (`40.000 Kz/mês` + `30% Freelancer`):** confirmar que a configuração em produção reflete os valores publicados em `/parceria`.
6. **DNS/SSL e preparação dos repositórios externos:** validar DNS/SSL de `escolar.sisgesc.net`, `spi.sisgesc.net` e `developers.sisgesc.net`, atualizar o branding interno da aplicação `SIGESC-PAYMENTE-INTELIGENTE` antes de abrir `spi.sisgesc.net` a tráfego externo, e uniformizar `FE/323/AGT/2026` no cabeçalho XML SAF-T de `SISGESC-COMERCIAL-NEW_LAYOUT` e no `.env` de `SIGESC-FOR-DEVELOPERS`.
