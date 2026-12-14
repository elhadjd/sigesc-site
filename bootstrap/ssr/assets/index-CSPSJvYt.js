import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useMemo } from "react";
import { usePage, Link } from "@inertiajs/react";
import { FiSearch, FiArrowUpRight, FiArrowRight, FiCheck } from "react-icons/fi";
import { f as features, a as SIGESC_AGT_CERT_NUMBER, H as HeaderComponent, b as SIGESC_GETTING_STARTED_URL, e as ecosystemProducts, F as FooterComponent } from "./Header-CKjbPjGH.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import { S as SeoHead } from "./SeoHead-CIggeg4_.js";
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
const CATEGORY_TABS = [
  { id: "all", label: "Todos os Módulos (21)" },
  { id: "new", label: "Novos & Destaques (7)" },
  { id: "Fiscal & Faturação", label: "Fiscal, Faturação & Contratos" },
  { id: "Vendas & POS", label: "Vendas & POS" },
  { id: "IA & Omnicanal", label: "WhatsApp, IA & Telefonia" },
  { id: "Stock & Operações", label: "Stock & Compras" },
  { id: "E-Commerce & Expansão", label: "E-Commerce & Marketplace" },
  { id: "Finanças & Capital Humano", label: "Tesouraria, RH & Relatórios" }
];
function ModuleCard({ item }) {
  const Icon = item.icon;
  return /* @__PURE__ */ jsxs("article", { className: "group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md", children: [
    /* @__PURE__ */ jsxs(
      Link,
      {
        href: item.href,
        className: "relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: item.image,
              alt: item.imageAlt || `SIGESC Comercial — ${item.name}`,
              title: `SIGESC Comercial — ${item.name}`,
              width: 1440,
              height: 900,
              decoding: "async",
              loading: "lazy",
              className: "h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.015]"
            }
          ),
          item.isNew && /* @__PURE__ */ jsx("span", { className: "absolute top-3 left-3 rounded bg-[#072235] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#7dd3fc] shadow-sm", children: "Novo" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col p-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0284c7]", children: item.category }),
        /* @__PURE__ */ jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-[#072235]", children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" }) })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "mt-2 font-serif text-xl font-semibold text-slate-900 group-hover:text-[#0284c7]", children: /* @__PURE__ */ jsx(Link, { href: item.href, children: item.name }) }),
      /* @__PURE__ */ jsx("p", { className: "mt-2.5 text-sm leading-relaxed text-slate-600", children: item.desc }),
      /* @__PURE__ */ jsx("ul", { className: "mt-4 flex-1 space-y-2 border-t border-slate-100 pt-4", children: item.highlights.map((bullet) => /* @__PURE__ */ jsxs(
        "li",
        {
          className: "flex items-start gap-2 text-xs leading-relaxed text-slate-700",
          children: [
            /* @__PURE__ */ jsx(FiCheck, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284c7]" }),
            /* @__PURE__ */ jsx("span", { children: bullet })
          ]
        },
        bullet
      )) }),
      /* @__PURE__ */ jsx("div", { className: "mt-6 pt-1", children: /* @__PURE__ */ jsxs(
        Link,
        {
          href: item.href,
          className: "inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#072235] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0c324d] sm:text-sm",
          children: [
            /* @__PURE__ */ jsx("span", { children: "Explorar módulo" }),
            /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
          ]
        }
      ) })
    ] })
  ] });
}
function SolutionsPage() {
  const { props } = usePage();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const filteredModules = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return features.filter((item) => {
      const matchCat = activeCategory === "all" ? true : activeCategory === "new" ? Boolean(item.isNew) : item.category === activeCategory;
      const matchSearch = !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.category.toLowerCase().includes(q) || item.highlights.some((h) => h.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchTerm]);
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo: props.seo,
        fallbackTitle: `Soluções e Módulos SIGESC | Faturação Eletrónica AGT ${SIGESC_AGT_CERT_NUMBER}, IA, PDV & WhatsApp`,
        fallbackDescription: "Explore os 21 módulos integrados do SIGESC Comercial em Angola: Faturação Eletrónica AGT, IA Copilot, WhatsApp Live Inbox, PDV, Restauração, Stock, RH e Loja Virtual."
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth: props.auth }),
    /* @__PURE__ */ jsxs("main", { className: "bg-white text-[#0c1f2c] antialiased", children: [
      /* @__PURE__ */ jsx("section", { className: "bg-[#072235] pt-24 pb-16 text-white sm:pt-28 sm:pb-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
          /* @__PURE__ */ jsxs("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]", children: [
            "SIGESC Comercial · Certificação AGT ",
            SIGESC_AGT_CERT_NUMBER
          ] }),
          /* @__PURE__ */ jsx("h1", { className: "mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-5xl", children: "21 módulos nativos para gerir cada área da sua empresa num só sistema" }),
          /* @__PURE__ */ jsx("p", { className: "mt-5 text-base leading-relaxed text-white/80 sm:text-lg", children: "Ative apenas o que precisa hoje e acrescente novos módulos à medida que cresce — da Faturação Eletrónica AGT e Ponto de Venda ao Assistente IA Copilot, WhatsApp Live Inbox, Restauração, RH (IRT/INSS) e Loja Virtual." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative w-full max-w-md", children: [
            /* @__PURE__ */ jsx(FiSearch, { className: "pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "solutions-search-input",
                type: "search",
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value),
                placeholder: "Pesquisar módulo (ex.: AGT, IA, WhatsApp, Restaurante, IRT...)",
                className: "w-full rounded-md border border-white/20 bg-white/10 py-2.5 pr-4 pl-10 text-sm text-white placeholder-white/55 focus:border-[#7dd3fc] focus:bg-white/15 focus:outline-none"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: SIGESC_GETTING_STARTED_URL,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 rounded-md bg-[#0284c7] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0369a1]",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Começar avaliação gratuita" }),
                  /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              Link,
              {
                href: "/produtos",
                className: "inline-flex items-center gap-2 rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10",
                children: /* @__PURE__ */ jsx("span", { children: "Ver outros produtos SIGESC" })
              }
            )
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "bg-[#f3f7fa] py-14 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: CATEGORY_TABS.map((tab) => {
          const active = activeCategory === tab.id;
          return /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveCategory(tab.id),
              className: `rounded-md px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${active ? "bg-[#072235] text-white shadow-sm" : "border border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"}`,
              children: tab.label
            },
            tab.id
          );
        }) }),
        filteredModules.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center", children: [
          /* @__PURE__ */ jsxs("p", { className: "font-serif text-xl font-semibold text-slate-900", children: [
            "Nenhum módulo encontrado para “",
            searchTerm,
            "”"
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setSearchTerm("");
                setActiveCategory("all");
              },
              className: "mt-4 rounded-md bg-[#072235] px-4 py-2 text-xs font-semibold text-white",
              children: "Mostrar todos os 21 módulos"
            }
          )
        ] }) : /* @__PURE__ */ jsx("div", { className: "mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3", children: filteredModules.map((item) => /* @__PURE__ */ jsx(ModuleCard, { item }, item.slug)) })
      ] }) }),
      /* @__PURE__ */ jsx("section", { className: "border-t border-slate-200 bg-white py-16 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end", children: [
          /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]", children: "Plataformas especializadas por sector" }),
            /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl", children: "Gere uma clínica, consultório dentário, escola, hotel ou holding?" }),
            /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-slate-600 sm:text-base", children: "Conheça também as plataformas dedicadas do Ecossistema SIGESC com fluxos específicos para a sua área." })
          ] }),
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: "/produtos",
              className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#072235] hover:underline",
              children: [
                /* @__PURE__ */ jsx("span", { children: "Ver todos os 8 produtos" }),
                /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4", children: ecosystemProducts.filter((p) => p.slug !== "comercial").slice(0, 4).map((prod) => /* @__PURE__ */ jsxs(
          Link,
          {
            href: prod.href,
            className: "group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60 transition hover:border-slate-300 hover:bg-white hover:shadow-sm",
            children: [
              /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] overflow-hidden border-b border-slate-200/70 bg-slate-100", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: prod.image,
                  alt: prod.name,
                  loading: "lazy",
                  className: "h-full w-full object-contain object-top"
                }
              ) }),
              /* @__PURE__ */ jsxs("div", { className: "p-4", children: [
                /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284c7]", children: prod.sector }),
                /* @__PURE__ */ jsx("h3", { className: "mt-1 font-serif text-lg font-semibold text-slate-900", children: prod.name }),
                /* @__PURE__ */ jsx("p", { className: "mt-1 line-clamp-2 text-xs text-slate-600", children: prod.tagline })
              ] })
            ]
          },
          prod.slug
        )) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  SolutionsPage as default
};
