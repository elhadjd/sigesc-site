import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect, useMemo } from "react";
import { usePage, Link } from "@inertiajs/react";
import { FiCheck, FiArrowUpRight, FiArrowRight, FiChevronDown } from "react-icons/fi";
import { t as trackEvent, b as SIGESC_GETTING_STARTED_URL, a as SIGESC_AGT_CERT_NUMBER, H as HeaderComponent, d as decorateOutboundUrl, i as buildContextualWhatsAppUrl, F as FooterComponent } from "./Header-CMTQ6ij1.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import { S as SeoHead } from "./SeoHead-D8rSQgYV.js";
import "axios";
import "react-icons/ai";
import "react-icons/bi";
import "react-icons/bs";
import "react-icons/fa";
import "framer-motion";
import "./index-DJUNAe3r.js";
import "react-toastify";
import "react-icons/fa6";
import "react-icons/ri";
import "react-helmet";
const ANGOLA_FALLBACK_PLANS = [
  {
    id: "essencial",
    name: "Essencial PME",
    subtitle: "Para lojas, prestadores de serviços e microempresas em arranque",
    monthlyFormatted: "15.000 Kz",
    annualFormatted: "150.000 Kz",
    periodLabel: "/mês",
    features: [
      `Faturação Eletrónica Certificada AGT (${SIGESC_AGT_CERT_NUMBER})`,
      "Ponto de Venda (PDV) rápido com modo offline",
      "Gestão de Stock e catálogo de produtos/serviços",
      "Emissão de FT, FR, Proformas, Recibos e SAF-T (AO)",
      "Até 3 utilizadores e 1 estabelecimento",
      "Suporte técnico em horário comercial"
    ],
    ctaLabel: "Começar avaliação gratuita",
    ctaHref: SIGESC_GETTING_STARTED_URL,
    external: true
  },
  {
    id: "profissional",
    name: "Profissional & Omnicanal",
    subtitle: "Para empresas em crescimento, retalho multi-caixa e restauração",
    monthlyFormatted: "28.500 Kz",
    annualFormatted: "285.000 Kz",
    periodLabel: "/mês",
    highlighted: true,
    badge: "Mais Escolhido em Angola",
    features: [
      "Tudo do Essencial + Séries Fiscais Eletrónicas AGT ilimitadas",
      "POS Restauração (salas, mesas e cozinha) + Agendamentos",
      "Gestão Financeira, Compras, Parcelas e Subscrições",
      "Recursos Humanos completo (Folha Salarial, IRT e INSS)",
      "CRM Kanban + WhatsApp Live Inbox + Assistente IA Copilot",
      "Loja Virtual própria ({empresa}.sisgesc.net) e Marketplace",
      "Multiarmazém (até 3 filiais) e suporte prioritário"
    ],
    ctaLabel: "Testar Plano Profissional",
    ctaHref: SIGESC_GETTING_STARTED_URL,
    external: true
  },
  {
    id: "corporativo",
    name: "Corporativo & Multiempresa",
    subtitle: "Para redes de lojas, distribuidoras, holdings e grandes operações",
    monthlyFormatted: "Sob consulta",
    annualFormatted: "Proposta anual",
    periodLabel: "",
    badge: "Escala & Integração",
    features: [
      "Todos os 19 módulos do SIGESC Comercial sem limite de utilizadores",
      "Filiais e armazéns ilimitados nas 18 províncias de Angola",
      "Salas de Videoconferência HD, Agente Meta AI e Dropshipping",
      "Integração com SIGESC HUB (Contabilidade PGC Angola)",
      "Validação OCR antifraude (SIGESC Pagamento Inteligente)",
      "Formação dedicada à equipa e gestor de conta em Luanda"
    ],
    ctaLabel: "Solicitar proposta corporativa",
    ctaHref: "/contact",
    external: false
  }
];
const PRICING_FAQS = [
  {
    q: "Quais são os métodos de pagamento aceites em Angola?",
    a: "Aceitamos Transferência Bancária (IBAN BAI, BFA, Millennium Atlântico, BIC), Multicaixa Express, Referência Multicaixa e pagamento presencial."
  },
  {
    q: "Todos os planos incluem certificação oficial da AGT?",
    a: `Sim. Todos os planos operam sobre o software certificado pela Administração Geral Tributária sob o n.º ${SIGESC_AGT_CERT_NUMBER}, incluindo exportação SAF-T (AO) e Faturação Eletrónica.`
  },
  {
    q: "Existe período de teste gratuito antes de pagar?",
    a: "Sim. Pode criar a conta da sua empresa em admin.sisgesc.net/getting-started e validar os módulos com a sua equipa antes de subscrever."
  },
  {
    q: "Sou revendedor, consultor de TI ou contabilista. Existe um plano de parceria?",
    a: "Sim! O Programa Parceiro SIGESC custa 40.000 Kz/mês com licenças ilimitadas (cloud e offline) para revenda e implantação, ou modalidade Freelancer sem mensalidade com 30% de comissão."
  }
];
function formatKwanza(val) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0)
    return String(val || "Sob consulta");
  return `${new Intl.NumberFormat("pt-AO").format(Math.round(num))} Kz`;
}
function PricesPage() {
  const { props } = usePage();
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [openFaq, setOpenFaq] = useState(0);
  useEffect(() => {
    trackEvent("view_pricing", { billing_cycle: billingCycle }, "view_pricing", 6e4);
  }, []);
  const resolvedPlans = useMemo(() => {
    var _a;
    const raw = Array.isArray(props.plans) ? props.plans : Array.isArray((_a = props.plans) == null ? void 0 : _a.data) ? props.plans.data : [];
    const validRaw = raw.filter((p) => {
      const monthly = Number((p == null ? void 0 : p.monthly_price) ?? (p == null ? void 0 : p.price) ?? (p == null ? void 0 : p.amount) ?? 0);
      const name = String((p == null ? void 0 : p.name) ?? (p == null ? void 0 : p.title) ?? "").trim().toLowerCase();
      const isEnglishCyclePlaceholder = [
        "quarterly",
        "semi-annual",
        "one year",
        "monthly plan"
      ].includes(name);
      return Number.isFinite(monthly) && monthly > 0 && name.length > 0 && !isEnglishCyclePlaceholder;
    });
    if (validRaw.length >= 2) {
      return validRaw.slice(0, 4).map((p, idx) => {
        const monthly = p.monthly_price ?? p.price ?? p.amount;
        const annual = p.annual_price ?? p.yearly_price ?? (Number(monthly) ? Number(monthly) * 10 : null);
        const planFeatures = Array.isArray(p.features) ? p.features.map((f) => typeof f === "string" ? f : (f == null ? void 0 : f.name) || "").filter(Boolean) : ANGOLA_FALLBACK_PLANS[Math.min(idx, 2)].features;
        return {
          id: String(p.id ?? idx),
          name: String(p.name ?? p.title ?? `Plano ${idx + 1}`),
          subtitle: String(
            p.description ?? ANGOLA_FALLBACK_PLANS[Math.min(idx, 2)].subtitle
          ),
          monthlyFormatted: formatKwanza(monthly),
          annualFormatted: annual ? formatKwanza(annual) : formatKwanza(monthly),
          periodLabel: Number(monthly) > 0 ? "/mês" : "",
          highlighted: idx === 1 || Boolean(p.popular || p.recommended),
          badge: idx === 1 ? "Mais Escolhido" : void 0,
          features: planFeatures.length > 0 ? planFeatures : ANGOLA_FALLBACK_PLANS[Math.min(idx, 2)].features,
          ctaLabel: "Começar agora",
          ctaHref: SIGESC_GETTING_STARTED_URL,
          external: true
        };
      });
    }
    return ANGOLA_FALLBACK_PLANS;
  }, [props.plans]);
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo: props.seo,
        fallbackTitle: `Planos e Preços SIGESC Angola | Software Certificado AGT ${SIGESC_AGT_CERT_NUMBER}`,
        fallbackDescription: "Consulte os planos em Kwanzas (AOA) do SIGESC Comercial certificado pela AGT em Angola: PDV, Faturação Eletrónica, Stock, Restauração, IA, WhatsApp e RH."
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth: props.auth }),
    /* @__PURE__ */ jsxs("main", { className: "bg-white text-[#0b1e2d] antialiased", children: [
      /* @__PURE__ */ jsx("section", { className: "bg-[#072030] pt-14 pb-16 text-white sm:pt-20 sm:pb-20", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl text-center", children: [
        /* @__PURE__ */ jsxs("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]", children: [
          "Preços Transparentes em Kwanzas (AOA) · AGT ",
          SIGESC_AGT_CERT_NUMBER
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl", children: "Planos dimensionados para cada fase da sua empresa em Angola" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 text-base text-white/80 sm:text-lg", children: "Sem taxas escondidas de instalação. Inclui atualizações fiscais da AGT, cópias de segurança na cloud e suporte local especializado." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 inline-flex rounded-lg border border-white/15 bg-white/10 p-1", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setBillingCycle("monthly");
                trackEvent("select_billing_cycle", {
                  billing_cycle: "monthly"
                });
              },
              className: `rounded-md px-5 py-2 text-xs font-semibold transition sm:text-sm ${billingCycle === "monthly" ? "bg-white text-[#072030] shadow-sm" : "text-white/80 hover:text-white"}`,
              children: "Subscrição Mensal"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setBillingCycle("annual");
                trackEvent("select_billing_cycle", {
                  billing_cycle: "annual"
                });
              },
              className: `rounded-md px-5 py-2 text-xs font-semibold transition sm:text-sm ${billingCycle === "annual" ? "bg-white text-[#072030] shadow-sm" : "text-white/80 hover:text-white"}`,
              children: "Subscrição Anual (2 meses oferta)"
            }
          )
        ] })
      ] }) }) }),
      /* @__PURE__ */ jsx("section", { className: "bg-[#f3f7fa] py-16 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsx("div", { className: "grid gap-8 lg:grid-cols-3", children: resolvedPlans.map((plan) => {
          const displayPrice = billingCycle === "annual" ? plan.annualFormatted : plan.monthlyFormatted;
          const displayPeriod = !plan.periodLabel ? "" : billingCycle === "annual" ? "/ano" : plan.periodLabel;
          return /* @__PURE__ */ jsxs(
            "article",
            {
              className: `flex flex-col rounded-2xl p-8 transition ${plan.highlighted ? "bg-[#072030] text-white shadow-xl" : "border border-slate-200 bg-white text-slate-900 shadow-sm"}`,
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsx("h2", { className: "font-serif text-2xl font-semibold", children: plan.name }),
                  plan.badge && /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: `rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${plan.highlighted ? "bg-[#0284c7] text-white" : "bg-slate-100 text-slate-700"}`,
                      children: plan.badge
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx(
                  "p",
                  {
                    className: `mt-2 text-sm leading-relaxed ${plan.highlighted ? "text-white/75" : "text-slate-600"}`,
                    children: plan.subtitle
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "my-7 border-y border-current/10 py-6", children: [
                  /* @__PURE__ */ jsx("span", { className: "font-serif text-4xl font-semibold", children: displayPrice }),
                  displayPeriod && /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: `ml-1.5 text-sm ${plan.highlighted ? "text-white/65" : "text-slate-500"}`,
                      children: displayPeriod
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("ul", { className: "mb-8 flex-1 space-y-3 text-sm", children: plan.features.map((feat) => /* @__PURE__ */ jsxs(
                  "li",
                  {
                    className: "flex items-start gap-2.5",
                    children: [
                      /* @__PURE__ */ jsx(
                        FiCheck,
                        {
                          className: `mt-0.5 h-4 w-4 shrink-0 ${plan.highlighted ? "text-[#7dd3fc]" : "text-[#0284c7]"}`
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "span",
                        {
                          className: plan.highlighted ? "text-white/90" : "text-slate-700",
                          children: feat
                        }
                      )
                    ]
                  },
                  feat
                )) }),
                plan.external ? /* @__PURE__ */ jsxs(
                  "a",
                  {
                    href: decorateOutboundUrl(plan.ctaHref, {
                      plan: plan.id,
                      cycle: billingCycle
                    }),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: `inline-flex w-full items-center justify-center gap-2 rounded-md px-5 py-3.5 text-sm font-semibold transition ${plan.highlighted ? "bg-[#0284c7] text-white hover:bg-[#0369a1]" : "bg-[#072030] text-white hover:bg-[#0c3148]"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { children: plan.ctaLabel }),
                      /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
                    ]
                  }
                ) : /* @__PURE__ */ jsxs(
                  Link,
                  {
                    href: `/contact?intent=pricing&product=comercial&plan=${encodeURIComponent(
                      plan.id
                    )}&cycle=${billingCycle}`,
                    className: "inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#072030] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0c3148]",
                    children: [
                      /* @__PURE__ */ jsx("span", { children: plan.ctaLabel }),
                      /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                    ]
                  }
                )
              ]
            },
            plan.id
          );
        }) }),
        /* @__PURE__ */ jsxs("div", { className: "mt-12 grid gap-6 md:grid-cols-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-slate-200 bg-white p-7", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-[#0284c7]", children: "Programa Parceiro & Revenda" }),
            /* @__PURE__ */ jsx("h3", { className: "mt-2 font-serif text-xl font-semibold text-slate-900", children: "40.000 Kz/mês com licenças ilimitadas (cloud e offline)" }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-slate-600", children: "Revenda e implemente o SIGESC nos seus clientes empresariais ou atue como Freelancer com 30% de comissão sem mensalidade." }),
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: "/parceria",
                className: "mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:text-[#0284c7]",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Ver condições de Parceria" }),
                  /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-slate-200 bg-white p-7", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-[#0284c7]", children: "Produtos Sectoriais & API" }),
            /* @__PURE__ */ jsx("h3", { className: "mt-2 font-serif text-xl font-semibold text-slate-900", children: "Hospitalar, Odonto, Escolar, Hotelaria, Pagamentos & API" }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-slate-600", children: "Precisa de licenciamento específico para clínica, consultório dentário, escola, hotel, validação OCR ou API para Developers?" }),
            /* @__PURE__ */ jsxs("div", { className: "mt-4 flex flex-wrap gap-4", children: [
              /* @__PURE__ */ jsxs(
                Link,
                {
                  href: "/produtos",
                  className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:text-[#0284c7]",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Explorar os 8 produtos" }),
                    /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxs(
                "a",
                {
                  href: buildContextualWhatsAppUrl(
                    "Olá! Estou na página de Preços em sisgesc.net e gostaria de pedir uma cotação para os produtos do ecossistema SIGESC."
                  ),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "inline-flex items-center gap-1 text-sm font-semibold text-[#0284c7] hover:underline",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Pedir cotação no WhatsApp" }),
                    /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
                  ]
                }
              )
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "bg-white py-16 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl font-semibold text-slate-900", children: "Perguntas frequentes sobre subscrição e pagamentos" }),
        /* @__PURE__ */ jsx("div", { className: "mt-8 divide-y divide-slate-200 border-y border-slate-200", children: PRICING_FAQS.map((item, idx) => {
          const open = openFaq === idx;
          return /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => setOpenFaq(open ? null : idx),
                className: "flex w-full items-center justify-between gap-4 py-5 text-left",
                children: [
                  /* @__PURE__ */ jsx("span", { className: "text-base font-semibold text-slate-900", children: item.q }),
                  /* @__PURE__ */ jsx(
                    FiChevronDown,
                    {
                      className: `h-5 w-5 shrink-0 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`
                    }
                  )
                ]
              }
            ),
            open && /* @__PURE__ */ jsx("p", { className: "pb-5 text-sm leading-relaxed text-slate-600 sm:text-base", children: item.a })
          ] }, item.q);
        }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  PricesPage as default
};
