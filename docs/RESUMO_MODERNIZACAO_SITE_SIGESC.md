# Relatório de Modernização do Site Oficial SIGESC (`sisgesc.net`)

Documento de síntese técnica, visual e editorial de todo o trabalho realizado no repositório `sigesc-site` para alinhar o portal oficial à nova geração do **SIGESC Comercial** e aos **8 produtos oficiais do Ecossistema SIGESC em Angola**.

## 1. Diretrizes de Escopo, Marca e Jurisdição Fiscal

- **Domínio canónico**: `https://sisgesc.net` (e subdomínios oficiais `*.sisgesc.net`).
- **Certificação Fiscal**: Administração Geral Tributária de Angola — **`FE/323/AGT/2026`** (eliminação total de referências antigas a `NF-e`, `BRL`, `PIX` ou legislação brasileira).
- **Idioma e Moeda**: Português de Angola (`pt-AO`) e Kwanzas (`Kz` / `AOA`).
- **Exclusão Estrita**: Zero páginas, logótipos ou menções a **ZYVO** e **BO** em todo o site.

---

## 2. Capturas de Ecrã Reais com Dados Demonstrativos (`77` PNGs `1440x900`)

Cada sistema do ecossistema foi executado localmente com dados demonstrativos angolanos (empresas, NIFs, bancos `BAI`, `BFA`, `Millennium Atlântico`, `BIC`, `Multicaixa Express`, pacientes, alunos, hóspedes e faturas certificadas) para capturar interfaces reais:

| Produto / Área | Diretório de Imagens | Total | Ecrãs Capturados |
| :--- | :--- | :---: | :--- |
| **SIGESC Comercial** | `public/img/comercial/` | **26** | Dashboard executivo, Documentos AGT, Séries Fiscais AGT, Exportação SAF-T (AO), Nova Fatura, Faturas Parceladas, Subscrições, PDV Terminal, POS Restauração (Salas/Mesas/Cozinha), Stock & Armazéns, Compras, Tesouraria, CRM Kanban, Agendamentos, WhatsApp Live Inbox, IA Copilot, Agente Meta AI, Videoconferência HD, Loja Online, Marketplace, Dropshipping e RH (Folha IRT/INSS). |
| **SIGESC Hospitalar & Clínica** | `public/img/produtos/hospitalar/` | **10** | Painel clínico, Receção/Admissão, Triagem de Manchester, Consultório SOAP + CID-10, Internamento & Camas, Laboratório, Farmácia Hospitalar, Agenda médica, Faturação AGT/Seguradoras e Portal do Paciente. |
| **SIGESC Odonto** | `public/img/produtos/odonto/` | **6** | Dashboard odontológico, Odontograma clínico interativo dente-a-dente, Agenda por cadeira, Orçamentos & Planos de tratamento, Pacientes e Faturação AGT. |
| **SIGESC Escolar** | `public/img/produtos/escolar/` | **8** | Painel académico, Alunos & Matrículas, Propinas & Multicaixa, Boletins & Pautas, Cursos/Turmas, Exames INAV, Frota de instrução e Aulas práticas. |
| **SIGESC Hotelaria** | `public/img/produtos/hotelaria/` | **7** | Receção & Ocupação, Mapa visual de Quartos, Reservas & Tarifas, Hóspedes, Housekeeping (Governança), POS Bar/Restaurante e Faturação de Estadia AGT. |
| **SIGESC Pagamento Inteligente** | `public/img/produtos/pagamento-inteligente/` | **8** | Painel antifraude, Validação OCR real (Tesseract) de comprovativos PDF bancários/Multicaixa angolanos, Fila de Revisão, Auditoria, Chaves de API e Integrações (100% marca SIGESC SPI). |
| **SIGESC para Developers** | `public/img/produtos/developers/` | **8** | Portal de parceiros tecnológicos, Sub-empresas (Merchants), Faturação Eletrónica AGT via API REST (`JWS RSA`), Chaves `sk_live`, Webhooks HMAC, Logs de requisições e Documentação OpenAPI. |
| **SIGESC HUB** | `public/img/produtos/hub/` | **4** | Visão consolidada multiempresa para contabilistas, Contabilidade PGC Angola, Vendas e Carteira de Empresas clientes. |

---

## 3. Páginas Dedicadas dos 8 Produtos do Ecossistema

Configuradas em `config/sigesc_products.php`, servidas por `app/Http/Controllers/public/ProductsController.php` e renderizadas com o componente `resources/js/Components/ecosystem/ProductShowcasePage.tsx` (moldura `16:10` sem recortes, seletor interativo de ecrãs, ampliação em lightbox, capacidades operacionais, especificações e FAQs):

| Produto | Rota Principal (e Aliases) | Subdomínio Oficial | Página Frontend |
| :--- | :--- | :--- | :--- |
| **Catálogo Geral (8 Produtos)** | `/produtos` | `sisgesc.net/produtos` | `resources/js/Pages/produtos/index.tsx` |
| **1. SIGESC Comercial** | `/produtos/comercial` | `admin.sisgesc.net` | `resources/js/Pages/produtos/comercial.tsx` |
| **2. SIGESC Hospitalar & Clínica** | `/produtos/hospitalar`, `/produtos/clinica` | `clinic.sisgesc.net` | `resources/js/Pages/produtos/hospitalar.tsx` |
| **3. SIGESC Odonto** | `/produtos/odonto` | `odonto.sisgesc.net` | `resources/js/Pages/produtos/odonto.tsx` |
| **4. SIGESC Escolar** | `/produtos/escolar` | `escola.sisgesc.net` | `resources/js/Pages/produtos/escolar.tsx` |
| **5. SIGESC Hotelaria** | `/produtos/hotelaria`, `/produtos/hotel` | `hotel.sisgesc.net` | `resources/js/Pages/produtos/hotelaria.tsx` |
| **6. SIGESC Pagamento Inteligente** | `/produtos/pagamento-inteligente` | `spi.sisgesc.net` | `resources/js/Pages/produtos/pagamento-inteligente.tsx` |
| **7. SIGESC para Developers** | `/produtos/developers` | `developers.sisgesc.net` | `resources/js/Pages/produtos/developers.tsx` |
| **8. SIGESC HUB** | `/produtos/hub` | `hub.sisgesc.net` | `resources/js/Pages/produtos/hub.tsx` |

---

## 4. Novas Páginas Independentes de Funcionalidades & 19 Módulos Comerciais

### 4.1. 5 Novas Páginas Independentes
1. **Faturação Eletrónica AGT (`FE/323/AGT/2026`)**: `/faturacao-eletronica-agt` e `/modules/faturacao-eletronica-agt`
2. **Inteligência Artificial (Copilot & Meta AI)**: `/inteligencia-artificial` e `/modules/inteligencia-artificial`
3. **WhatsApp Live Inbox & Omnicanal**: `/whatsapp-omnicanal` e `/modules/whatsapp-e-omnicanal`
4. **POS Restauração, Mesas & Cozinha**: `/pos-restauracao` e `/modules/restaurantes`
5. **Faturas Parceladas & Subscrições**: `/faturas-parceladas` e `/modules/faturas-parceladas-e-subscricoes`

### 4.2. Diretório `/solutions` e 14 Módulos Core
- Diretório `/solutions` (`resources/js/Pages/modules/index.tsx`) renovado com pesquisa e filtros por categoria.
- Todos os 14 módulos base (`faturamento`, `ponto-de-venda`, `estoque`, `compras`, `financeiro`, `recursos-humanos`, `crm`, `agendamentos`, `conferencias`, `loja-virtual`, `marketplace`, `dropshipping`, `relatorios`, `multiempresa`) atualizados em `config/sigesc_modules.php` e `resources/js/services/public/veriables.ts` com ecrãs reais e regras fiscais angolanas (IRT, INSS 3%/8%, IVA 14%).

---

## 5. Homepage, Navegação, Preços, Parceria, Carreiras e SEO/GEO

- **Homepage (`/`)**: Hero interativo com 6 separadores de ecrãs reais (`Demonstration.tsx`), destaque das 5 novas funcionalidades, grelha dos 8 produtos do ecossistema, diretório dos 14 módulos, ferramentas fiscais gratuitas e CTA de parceria.
- **Cabeçalho (`Header.tsx`) & Rodapé (`Footer.tsx`)**: Barra superior oficial `FE/323/AGT/2026`, navegação principal em 7 itens sem sobreposição com menus de 2 colunas (`Produtos`, `Soluções`) e menu `Empresa`, além de subscrição de newsletter funcional (`/newsletter/new-email`).
- **Preços (`/prices`)**: Planos transparentes em Kwanzas — **Essencial PME** (`15.000 Kz/mês` | `150.000 Kz/ano`), **Profissional & Omnicanal** (`28.500 Kz/mês` | `285.000 Kz/ano`) e **Corporativo & Multiempresa** (`Sob consulta`).
- **Parceria (`/parceria`)**: Programa Parceiro a **40.000 Kz/mês com licenças ilimitadas (cloud e offline)** e modelo **Freelancer com 30% de comissão** sem mensalidade.
- **Depoimentos & Carreiras (`/clients/depoiments`, `/carreiras`)**: Testemunhos empresariais de Angola e layout editorial renovado (`Fraunces` + `Barlow`).
- **SEO, GEO & Sitemap (`/sitemap.xml`)**: `PublicPageContent.php`, `SeoBuilder.php`, `SitemapController.php` e `config/geo.php` atualizados com todas as novas rotas e dados estruturados JSON-LD.

---

## 6. Inventário de Ficheiros Criados e Atualizados

### Criados
- `config/sigesc_products.php`
- `app/Support/{ComercialMedia,OdontoMedia,EscolarMedia,HotelariaMedia,PagamentoInteligenteMedia,DevelopersMedia}.php`
- `resources/views/seo/product.blade.php`
- `resources/js/Components/ecosystem/ProductShowcasePage.tsx`
- `resources/js/Pages/produtos/{comercial,odonto,escolar,hotelaria,pagamento-inteligente,developers}.tsx`
- `77` capturas PNG `1440x900` em `public/img/comercial/` e `public/img/produtos/{hospitalar,odonto,escolar,hotelaria,pagamento-inteligente,developers,hub}/`

### Atualizados
- `routes/web.php`, `config/sigesc.php`, `config/sigesc_modules.php`, `config/geo.php`, `tailwind.config.js`
- `app/Http/Controllers/public/{ProductsController,modules,pricesController,SitemapController}.php`
- `app/Services/Seo/{PublicPageContent,SeoBuilder}.php`
- `app/Support/{HospitalarMedia,HubMedia,ConferenceMedia,CrmScreenshots,MarketplaceMedia}.php`
- `resources/js/services/public/{domains,veriables}.ts`
- `resources/js/Components/home/{Header,Footer,Demonstration}.tsx`
- `resources/js/Pages/{dashboard.tsx,produtos/index.tsx,produtos/hospitalar.tsx,produtos/hub.tsx,modules/index.tsx,modules/sigesc-modules.tsx,prices/index.tsx,partnership/index.tsx,clients/depoiments.tsx,careers/index.tsx,careers/show.tsx}`
