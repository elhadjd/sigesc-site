import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link } from "@inertiajs/react";
import { H as HeaderComponent, a as SIGESC_AGT_CERT_NUMBER, b as SIGESC_GETTING_STARTED_URL, F as FooterComponent } from "./Header-CKjbPjGH.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import { S as SeoHead } from "./SeoHead-CIggeg4_.js";
import { FiArrowRight, FiCheck, FiArrowUpRight } from "react-icons/fi";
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
const FILTER_GROUPS = [
  { id: "all", label: "Todos os produtos (8)", slugs: [] },
  { id: "erp", label: "ERP & Contabilidade", slugs: ["comercial", "hub"] },
  { id: "saude", label: "Saúde & Medicina Dentária", slugs: ["hospitalar", "odonto"] },
  { id: "sectoriais", label: "Educação & Hotelaria", slugs: ["escolar", "hotelaria"] },
  {
    id: "infra",
    label: "Pagamentos OCR & API Developers",
    slugs: ["pagamento-inteligente", "developers"]
  }
];
function ProdutosIndex({
  auth,
  seo,
  products
}) {
  const [activeGroup, setActiveGroup] = useState("all");
  const list = (products == null ? void 0 : products.length) ? products : [];
  const filtered = activeGroup === "all" ? list : list.filter((p) => {
    const group = FILTER_GROUPS.find((g) => g.id === activeGroup);
    const slug = p.slug || p.key;
    return group ? group.slugs.includes(slug) : true;
  });
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo,
        fallbackTitle: "Ecossistema de Produtos SIGESC | ERP, Saúde, Educação, Hotelaria, Pagamentos e API",
        fallbackDescription: "Conheça os 8 produtos oficiais SIGESC em Angola: Comercial ERP, Hospitalar, Odonto, Escolar, Hotelaria, Pagamento Inteligente, Developers API e HUB."
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth }),
    /* @__PURE__ */ jsxs("main", { className: "bg-white text-[#0c1f2c] antialiased", children: [
      /* @__PURE__ */ jsx("section", { className: "bg-[#072030] pt-24 pb-16 text-white sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid items-center gap-10 lg:grid-cols-12 lg:gap-12", children: [
          /* @__PURE__ */ jsxs("div", { className: "lg:col-span-6", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]", children: "Ecossistema SIGESC Angola · 8 Plataformas Integradas" }),
            /* @__PURE__ */ jsx("h1", { className: "mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-5xl", children: "Software especializado para cada sector, unido pelo mesmo núcleo fiscal" }),
            /* @__PURE__ */ jsxs("p", { className: "mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg", children: [
              "Do ERP SIGESC Comercial certificado pela AGT (",
              SIGESC_AGT_CERT_NUMBER,
              ") às plataformas dedicadas para Hospitais, Clínicas Dentárias, Escolas, Hotéis, Validação Antifraude de Pagamentos, API para Programadores e Contabilidade Multiempresa."
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3.5", children: [
              /* @__PURE__ */ jsxs(
                Link,
                {
                  href: "/produtos/comercial",
                  className: "inline-flex items-center gap-2 rounded-md bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0369a1]",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Ver SIGESC Comercial" }),
                    /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                  ]
                }
              ),
              /* @__PURE__ */ jsx(
                Link,
                {
                  href: "/contact",
                  className: "inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/12",
                  children: /* @__PURE__ */ jsx("span", { children: "Falar com consultor" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "lg:col-span-6", children: /* @__PURE__ */ jsxs("div", { className: "overflow-hidden rounded-xl border border-white/15 bg-white shadow-2xl", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3.5 py-2", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-slate-300" }),
                /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-slate-300" }),
                /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-slate-300" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "rounded border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-medium text-slate-500", children: "admin.sisgesc.net" }),
              /* @__PURE__ */ jsxs("span", { className: "text-[11px] font-semibold text-slate-500", children: [
                "AGT ",
                SIGESC_AGT_CERT_NUMBER
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] bg-slate-100", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: "/img/comercial/dashboard.png",
                alt: "Painel executivo do SIGESC Comercial em Angola",
                className: "h-full w-full object-contain object-top"
              }
            ) })
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl font-semibold", children: "8 Produtos" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-white/65 sm:text-sm", children: "Soluções próprias e nativas para Angola" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl font-semibold", children: SIGESC_AGT_CERT_NUMBER }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-white/65 sm:text-sm", children: "Certificação oficial Faturação Eletrónica AGT" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl font-semibold", children: "100% em Kwanzas" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-white/65 sm:text-sm", children: "IVA 14%, IRT, INSS, PGC Angola e Multicaixa" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl font-semibold", children: "API & Cloud" }),
            /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-white/65 sm:text-sm", children: "Sincronização segura entre unidades e HUB" })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "bg-[#f3f7f9] py-16 sm:py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between gap-6 lg:flex-row lg:items-end", children: [
          /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]", children: "Catálogo oficial" }),
            /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold text-[#0c1f2c] sm:text-4xl", children: "Escolha a plataforma certa para a sua operação" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: FILTER_GROUPS.map((group) => {
            const active = activeGroup === group.id;
            return /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveGroup(group.id),
                className: `rounded-md px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${active ? "bg-[#072030] text-white shadow-sm" : "border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"}`,
                children: group.label
              },
              group.id
            );
          }) })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-14 space-y-16 sm:space-y-20", children: filtered.map((product, index) => {
          const reverse = index % 2 === 1;
          const slug = product.slug || product.key;
          const internalPath = `/produtos/${slug}`;
          return /* @__PURE__ */ jsxs(
            "article",
            {
              className: "grid items-center gap-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12",
              children: [
                /* @__PURE__ */ jsxs(
                  "div",
                  {
                    className: `lg:col-span-5 ${reverse ? "lg:order-2" : ""}`,
                    children: [
                      /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.18em] text-[#0284c7]", children: product.sector || product.badge }),
                      /* @__PURE__ */ jsx("h3", { className: "mt-2 font-serif text-2xl font-semibold text-[#0c1f2c] sm:text-3xl", children: product.name }),
                      /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-sm font-medium text-slate-500", children: product.tagline }),
                      /* @__PURE__ */ jsx("p", { className: "mt-4 text-sm leading-relaxed text-slate-600 sm:text-base", children: product.description }),
                      product.highlights && product.highlights.length > 0 && /* @__PURE__ */ jsx("ul", { className: "mt-5 space-y-2", children: product.highlights.map((item) => /* @__PURE__ */ jsxs(
                        "li",
                        {
                          className: "flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm",
                          children: [
                            /* @__PURE__ */ jsx(FiCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" }),
                            /* @__PURE__ */ jsx("span", { children: item })
                          ]
                        },
                        item
                      )) }),
                      /* @__PURE__ */ jsxs("div", { className: "mt-7 flex flex-wrap gap-3", children: [
                        /* @__PURE__ */ jsxs(
                          Link,
                          {
                            href: internalPath,
                            className: "inline-flex items-center gap-2 rounded-md bg-[#072030] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0c3148]",
                            children: [
                              /* @__PURE__ */ jsx("span", { children: "Ver página e ecrãs" }),
                              /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                            ]
                          }
                        ),
                        product.external_url && /* @__PURE__ */ jsxs(
                          "a",
                          {
                            href: product.external_url,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50",
                            children: [
                              /* @__PURE__ */ jsx("span", { children: "Aceder" }),
                              /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
                            ]
                          }
                        )
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `lg:col-span-7 ${reverse ? "lg:order-1" : ""}`,
                    children: /* @__PURE__ */ jsxs(
                      Link,
                      {
                        href: internalPath,
                        className: "group block overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm",
                        children: [
                          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-b border-slate-200 bg-slate-50 px-3.5 py-2", children: [
                            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                              /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-slate-300" }),
                              /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-slate-300" }),
                              /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-slate-300" })
                            ] }),
                            /* @__PURE__ */ jsx("span", { className: "text-[11px] font-medium text-slate-500", children: product.badge })
                          ] }),
                          /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] w-full overflow-hidden bg-slate-100", children: /* @__PURE__ */ jsx(
                            "img",
                            {
                              src: product.image,
                              alt: product.name,
                              loading: index < 2 ? "eager" : "lazy",
                              className: "h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.01]"
                            }
                          ) })
                        ]
                      }
                    )
                  }
                )
              ]
            },
            product.key
          );
        }) })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "bg-[#072030] py-16 text-white", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
          /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl font-semibold", children: "Não sabe por qual produto começar?" }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-white/75", children: "A nossa equipa analisa a estrutura da sua empresa, clínica, escola, hotel ou grupo económico e configura a arquitetura SIGESC ideal." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3.5", children: [
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: SIGESC_GETTING_STARTED_URL,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex items-center gap-2 rounded-md bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0369a1]",
              children: [
                /* @__PURE__ */ jsx("span", { children: "Testar SIGESC Comercial" }),
                /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            Link,
            {
              href: "/contact",
              className: "inline-flex items-center gap-2 rounded-md border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10",
              children: /* @__PURE__ */ jsx("span", { children: "Agendar consultoria gratuita" })
            }
          )
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  ProdutosIndex as default
};
