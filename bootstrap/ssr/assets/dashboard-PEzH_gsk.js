import { jsxs, jsx } from "react/jsx-runtime";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import { f as features, a as SIGESC_AGT_CERT_NUMBER, b as SIGESC_GETTING_STARTED_URL, p as performanceMetrics, e as ecosystemProducts, c as SIGESC_WHATSAPP_URL, H as HeaderComponent, F as FooterComponent } from "./Header-CKjbPjGH.js";
import React, { useState, useEffect, Suspense } from "react";
import { Link } from "@inertiajs/react";
import { FiArrowUpRight, FiArrowRight, FiCheck, FiMaximize2, FiX } from "react-icons/fi";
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
const Contacts = React.lazy(() => import("./index-BQuERNmk.js"));
const CEOSection = React.lazy(() => import("./ceo-CJiNBsxc.js"));
const HERO_SCREENS = [
  {
    key: "dashboard",
    label: "Painel Comercial",
    routeHint: "admin.sisgesc.net",
    src: "/img/comercial/software-faturacao-gestao-comercial-sigesc-painel-angola.png",
    alt: "Software de faturação e gestão comercial SIGESC em Angola — painel executivo com receitas em Kwanzas e Assistente IA",
    caption: "Visão executiva em tempo real de faturação, vendas POS, cobranças, novos clientes e Voz IA."
  },
  {
    key: "faturacao",
    label: "Faturação & AGT",
    routeHint: "admin.sisgesc.net/billing/home",
    src: "/img/comercial/software-faturacao-emissao-faturas-proformas-agt-sigesc.png",
    alt: "Central de emissão de faturas FT, faturas-recibo FR e proformas PP no software certificado AGT SIGESC Comercial",
    caption: "Emissão de FT, FR, PP, RC e Notas de Crédito com certificação AGT FE/323/AGT/2026 e exportação PDF/Excel/Drive."
  },
  {
    key: "whatsapp",
    label: "WhatsApp & IA",
    routeHint: "admin.sisgesc.net/marketing/whatsapp-inbox",
    src: "/img/comercial/whatsapp-business-atendimento-conversas-ia-gestao-comercial-sigesc.png",
    alt: "Atendimento multiagente WhatsApp Business integrado ao software comercial SIGESC com respostas de Inteligência Artificial",
    caption: "Caixa multiagente oficial com assistente IA, áudio, grupos, disparos em massa e relatórios de desempenho."
  },
  {
    key: "tesouraria",
    label: "Tesouraria & Finanças",
    routeHint: "admin.sisgesc.net/finance",
    src: "/img/comercial/gestao-tesouraria-inteligencia-financeira-fluxo-caixa-sigesc.png",
    alt: "Centro de Inteligência Financeira e gestão de tesouraria com cofre fiscal e fluxo de caixa no SIGESC Comercial",
    caption: "Centro de Inteligência Financeira com Cofre Fiscal (IVA + IRT + INSS), Caixa Livre Real e projeção a 30/60/90 dias."
  },
  {
    key: "pdv",
    label: "Ponto de Venda (PDV)",
    routeHint: "admin.sisgesc.net/point-of-sale",
    src: "/img/comercial/sistema-ponto-de-venda-pos-faturacao-balcao-sigesc-angola.png",
    alt: "Terminal Ponto de Venda POS do software de faturação SIGESC Comercial com pedido ativo em Kwanzas",
    caption: "Terminal POS tátil ultrarrápido com leitura de código de barras, operação online/offline e sessões de caixa auditadas."
  },
  {
    key: "rh",
    label: "RH, IRT & INSS",
    routeHint: "admin.sisgesc.net/employees/analis",
    src: "/img/comercial/processamento-salarial-folha-pagamento-rh-angola-sigesc.png",
    alt: "Processamento salarial mensal em Kwanzas com Mapa Mensal AGT de IRT e Segurança Social no SIGESC Comercial",
    caption: "Gestão de equipa, ponto, contratos laborais, folha salarial em Kwanzas e Mapa Mensal IRT/INSS para o Portal da AGT."
  }
];
const OMNICHANNEL_STUDIO_SCREENS = [
  {
    key: "wa-relatorios",
    tag: "Analítica Omnicanal",
    title: "Relatórios WhatsApp: Individuais, Grupos & Empresa",
    routeHint: "admin.sisgesc.net/marketing/whatsapp-inbox#relatorios",
    src: "/img/comercial/whatsapp-relatorios-desempenho-metricas-atendimento-sigesc.png",
    alt: "Relatórios analíticos de desempenho do WhatsApp no SIGESC Comercial com taxas de sucesso, leitura e resposta",
    desc: "Meça com precisão a taxa de sucesso global, leituras, tempo médio e resposta em conversas 1-para-1 face a campanhas de grupo.",
    href: "/modules/whatsapp-e-omnicanal"
  },
  {
    key: "wa-grupos",
    tag: "Segmentação & Grupos",
    title: "Todos os Tipos de Grupos & Sincronização com Clientes",
    routeHint: "admin.sisgesc.net/marketing/whatsapp-inbox#grupos",
    src: "/img/comercial/whatsapp-grupos-contactos-segmentacao-campanhas-sigesc.png",
    alt: "Gestão de grupos de contactos WhatsApp sincronizados com clientes, e-mail e SMS no software SIGESC Comercial",
    desc: "Crie grupos sincronizados entre Clientes, WhatsApp, E-mail e SMS, valide telemóveis prontos e lance campanhas diretas ao grupo.",
    href: "/modules/whatsapp-e-omnicanal"
  },
  {
    key: "wa-massa",
    tag: "Campanhas Oficiais Meta",
    title: "Mensagens em Massa para Clientes, Etiquetas e Grupos",
    routeHint: "admin.sisgesc.net/marketing/whatsapp-inbox#campanhas",
    src: "/img/comercial/whatsapp-mensagens-massa-campanhas-clientes-grupos-sigesc.png",
    alt: "Assistente de disparo de mensagens em massa no WhatsApp para clientes e grupos no SIGESC Comercial",
    desc: "Dispare modelos aprovados pela Meta em 3 passos selecionando destinatários diretamente da base de clientes faturados no ERP.",
    href: "/modules/whatsapp-e-omnicanal"
  },
  {
    key: "fb-shopping",
    tag: "Meta Commerce & Redes",
    title: "Páginas do Facebook, Instagram Reels & Facebook Shopping",
    routeHint: "admin.sisgesc.net/marketing/facebook-shopping",
    src: "/img/comercial/facebook-shopping-catalogo-produtos-meta-commerce-sigesc.png",
    alt: "Integração Facebook Shopping, Páginas do Facebook e catálogos Meta sincronizados com o stock do SIGESC Comercial",
    desc: "Publique em simultâneo no Facebook e Instagram com produtos marcados, atenda no Messenger e sincronize catálogos Facebook Shopping.",
    href: "/modules/whatsapp-e-omnicanal"
  },
  {
    key: "ai-marketing",
    tag: "Estúdio Criativo IA",
    title: "SIGESC AI Marketing — Copy, Artes Visuais & Vídeo por IA",
    routeHint: "admin.sisgesc.net/marketing/ai-marketing",
    src: "/img/comercial/sigesc-ai-marketing-estudio-visual-geracao-criativos-ia.png",
    alt: "Estúdio Visual do SIGESC AI Marketing criando artes publicitárias empresariais com Inteligência Artificial",
    desc: "Gere textos de anúncio, roteiros de Reels e criativos gráficos com a paleta e o catálogo oficial da sua empresa.",
    href: "/modules/marketing"
  }
];
const FREE_TOOLS = [
  {
    title: "Calculadoras Fiscais 2026",
    desc: "Simule IVA 14%, IRT Grupo A e C (Lei n.º 14/25), Imposto Industrial e retenção 6,5%.",
    href: "/calculadoras"
  },
  {
    title: "Gerador de Fatura Grátis",
    desc: "Crie e imprima faturas, proformas e recibos em Kwanzas no navegador sem registo.",
    href: "/gerador-de-fatura"
  },
  {
    title: "Gerador QR & Código de Barras",
    desc: "Gere códigos EAN-13, CODE128 e QR Codes personalizados com o logótipo da empresa.",
    href: "/gerador-de-codigo-barras"
  },
  {
    title: "Biblioteca de Modelos A4",
    desc: "Mais de 20 modelos editáveis de fatura, proforma e orçamento prontos para imprimir.",
    href: "/modelos-de-fatura"
  },
  {
    title: "Pergunte ao Especialista",
    desc: "Esclareça dúvidas práticas sobre obrigações fiscais AGT, IVA, IRT e gestão em Angola.",
    href: "/pergunte-ao-especialista"
  }
];
const Demonstration = ({ auth }) => {
  const [activeHeroTab, setActiveHeroTab] = useState(0);
  const [activeOmniTab, setActiveOmniTab] = useState(0);
  const [zoomScreen, setZoomScreen] = useState(null);
  const activeScreen = HERO_SCREENS[activeHeroTab] || HERO_SCREENS[0];
  const activeOmni = OMNICHANNEL_STUDIO_SCREENS[activeOmniTab] || OMNICHANNEL_STUDIO_SCREENS[0];
  const newModules = features.filter((f) => f.isNew);
  const coreModules = features.filter((f) => !f.isNew);
  useEffect(() => {
    if (!zoomScreen)
      return;
    const onKey = (e) => {
      if (e.key === "Escape")
        setZoomScreen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomScreen]);
  return /* @__PURE__ */ jsxs("main", { className: "overflow-x-clip bg-white text-[#0b1e2d] antialiased", children: [
    /* @__PURE__ */ jsx("section", { className: "bg-[#072030] pt-10 pb-16 text-white sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid items-center gap-10 lg:grid-cols-12 lg:gap-12", children: [
        /* @__PURE__ */ jsxs("div", { className: "min-w-0 lg:col-span-5", children: [
          /* @__PURE__ */ jsxs("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]", children: [
            "Software Certificado pela AGT · ",
            SIGESC_AGT_CERT_NUMBER
          ] }),
          /* @__PURE__ */ jsx("h1", { className: "mt-3 font-serif text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl", children: "A plataforma completa para faturar, vender e gerir empresas em Angola" }),
          /* @__PURE__ */ jsx("p", { className: "mt-5 text-base leading-relaxed text-white/80 sm:text-lg", children: "Novo SIGESC Comercial com 21 módulos integrados: Faturação Eletrónica AGT, PDV, Tesouraria com Cofre Fiscal, Stock, Compras, RH (IRT/INSS), Contratos, Relatórios BI, Telefonia Cloud, SIGESC AI Marketing, WhatsApp e Facebook Shopping." }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3.5", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: SIGESC_GETTING_STARTED_URL,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center justify-center gap-2 rounded-md bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369a1]",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Começar avaliação gratuita" }),
                  /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: "/produtos",
                className: "inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/12",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Conhecer os 8 produtos" }),
                  /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/65", children: [
            /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsx(FiCheck, { className: "h-3.5 w-3.5 text-[#7dd3fc]" }),
              "Conformidade AGT 2026"
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsx(FiCheck, { className: "h-3.5 w-3.5 text-[#7dd3fc]" }),
              "Cloud, Desktop & Mobile"
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsx(FiCheck, { className: "h-3.5 w-3.5 text-[#7dd3fc]" }),
              "Suporte local em Luanda"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "min-w-0 lg:col-span-7", children: [
          /* @__PURE__ */ jsx("div", { className: "mb-3 flex flex-wrap gap-1.5", children: HERO_SCREENS.map((scr, idx) => {
            const active = idx === activeHeroTab;
            return /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveHeroTab(idx),
                className: `rounded-md px-3 py-1.5 text-xs font-semibold transition ${active ? "bg-[#0284c7] text-white shadow-sm" : "bg-white/10 text-white/75 hover:bg-white/18 hover:text-white"}`,
                children: scr.label
              },
              scr.key
            );
          }) }),
          /* @__PURE__ */ jsxs("figure", { className: "m-0 w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-white/15 bg-white shadow-[0_28px_60px_-20px_rgba(0,0,0,0.55)]", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2 sm:px-3.5", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 items-center gap-1.5", children: [
                /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-rose-400/80" }),
                /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-amber-400/80" }),
                /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-emerald-400/80" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate rounded border border-slate-200 bg-white px-2.5 py-0.5 text-center font-mono text-[11px] font-medium text-slate-600", children: activeScreen.routeHint }),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setZoomScreen({
                    title: activeScreen.label,
                    src: activeScreen.src,
                    alt: activeScreen.alt,
                    caption: activeScreen.caption
                  }),
                  className: "inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-200/70",
                  children: [
                    /* @__PURE__ */ jsx(FiMaximize2, { className: "h-3.5 w-3.5" }),
                    /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Ampliar" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: () => setZoomScreen({
                  title: activeScreen.label,
                  src: activeScreen.src,
                  alt: activeScreen.alt,
                  caption: activeScreen.caption
                }),
                className: "block w-full bg-slate-100 text-left focus:outline-none",
                children: /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] w-full overflow-hidden", children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: activeScreen.src,
                    alt: activeScreen.alt,
                    title: `SIGESC Comercial — ${activeScreen.label}`,
                    width: 1440,
                    height: 900,
                    decoding: "async",
                    loading: "eager",
                    fetchPriority: "high",
                    className: "h-full w-full object-contain object-top"
                  }
                ) })
              }
            ),
            /* @__PURE__ */ jsx("figcaption", { className: "sr-only", children: activeScreen.alt })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-2.5 text-xs text-white/75", children: activeScreen.caption })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4", children: performanceMetrics.map((m) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl font-semibold text-white sm:text-3xl", children: m.number }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs font-medium text-white/65 sm:text-sm", children: m.label })
      ] }, m.label)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "border-b border-slate-200 bg-white py-16 sm:py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between gap-4 lg:flex-row lg:items-end", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]", children: "Aquisição, Atendimento & Vendas Sociais no ERP" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[#0b1e2d] sm:text-4xl", children: "WhatsApp em massa, grupos, relatórios, Facebook Shopping e IA Marketing" }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-slate-600 sm:text-lg", children: "Sem ferramentas soltas: crie criativos com IA, publique no Facebook e Instagram marcando produtos do stock, dispare campanhas para grupos de clientes e converta conversas em faturas AGT." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: "/modules/whatsapp-e-omnicanal",
              className: "inline-flex items-center gap-1.5 rounded-md bg-[#072030] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0c3148] sm:text-sm",
              children: [
                /* @__PURE__ */ jsx("span", { children: "Explorar WhatsApp & Redes Meta" }),
                /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            Link,
            {
              href: "/modules/marketing",
              className: "inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 sm:text-sm",
              children: /* @__PURE__ */ jsx("span", { children: "Ver SIGESC AI Marketing" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-10 grid items-start gap-7 lg:grid-cols-12 lg:gap-9", children: [
        /* @__PURE__ */ jsx("div", { className: "min-w-0 space-y-2.5 lg:col-span-5", children: OMNICHANNEL_STUDIO_SCREENS.map((item, idx) => {
          const isActive = idx === activeOmniTab;
          return /* @__PURE__ */ jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveOmniTab(idx),
              className: `w-full rounded-xl border p-4 text-left transition ${isActive ? "border-[#0284c7] bg-[#f3f8fc] shadow-sm ring-1 ring-[#0284c7]/25" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"}`,
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold uppercase tracking-[0.14em] text-[#0284c7]", children: item.tag }),
                  /* @__PURE__ */ jsxs("span", { className: "font-mono text-[11px] font-semibold text-slate-400", children: [
                    "0",
                    idx + 1
                  ] })
                ] }),
                /* @__PURE__ */ jsx("h3", { className: "mt-1 font-serif text-base font-semibold text-slate-900 sm:text-lg", children: item.title }),
                isActive && /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm", children: item.desc })
              ]
            },
            item.key
          );
        }) }),
        /* @__PURE__ */ jsx("div", { className: "min-w-0 lg:col-span-7", children: /* @__PURE__ */ jsxs("figure", { className: "m-0 w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_22px_50px_-22px_rgba(15,23,42,0.25)]", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 items-center justify-between gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2.5 sm:px-3.5", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 items-center gap-1.5", children: [
              /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-rose-400/80" }),
              /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-amber-400/80" }),
              /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-emerald-400/80" })
            ] }),
            /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate rounded border border-slate-200 bg-white px-2.5 py-0.5 text-center font-mono text-[11px] font-medium text-slate-600", children: activeOmni.routeHint }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: () => setZoomScreen({
                  title: activeOmni.title,
                  src: activeOmni.src,
                  alt: activeOmni.alt,
                  caption: activeOmni.desc
                }),
                className: "inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-200/70",
                children: [
                  /* @__PURE__ */ jsx(FiMaximize2, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Ampliar HD" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: () => setZoomScreen({
                title: activeOmni.title,
                src: activeOmni.src,
                alt: activeOmni.alt,
                caption: activeOmni.desc
              }),
              className: "group block w-full bg-slate-100 text-left focus:outline-none",
              children: /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] w-full overflow-hidden", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: activeOmni.src,
                  alt: activeOmni.alt,
                  title: activeOmni.title,
                  width: 1440,
                  height: 900,
                  decoding: "async",
                  loading: "lazy",
                  className: "h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.008]"
                }
              ) })
            }
          ),
          /* @__PURE__ */ jsxs("figcaption", { className: "flex flex-col justify-between gap-2 border-t border-slate-100 bg-slate-50/90 px-4 py-3 sm:flex-row sm:items-center", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs font-medium text-slate-600", children: activeOmni.desc }),
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: activeOmni.href,
                className: "inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0284c7] hover:underline",
                children: [
                  /* @__PURE__ */ jsx("span", { children: "Ver módulo completo" }),
                  /* @__PURE__ */ jsx(FiArrowRight, { className: "h-3.5 w-3.5" })
                ]
              }
            )
          ] })
        ] }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "border-b border-slate-200 bg-[#f3f7fa] py-16 sm:py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]", children: "Módulos estratégicos em destaque" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[#0b1e2d] sm:text-4xl", children: "Novas áreas do SIGESC Comercial prontas para escalar a sua operação" }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-slate-600 sm:text-lg", children: "Cada módulo possui página dedicada com tour interativo pelos ecrãs reais capturados em produção." })
        ] }),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/solutions",
            className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:underline",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Ver todos os 21 módulos" }),
              /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid gap-8 lg:grid-cols-2", children: newModules.slice(0, 2).map((mod) => /* @__PURE__ */ jsxs(
        "article",
        {
          className: "group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md",
          children: [
            /* @__PURE__ */ jsx(
              Link,
              {
                href: mod.href,
                className: "block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100",
                children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: mod.image,
                    alt: mod.imageAlt || mod.name,
                    title: `SIGESC Comercial — ${mod.name}`,
                    width: 1440,
                    height: 900,
                    decoding: "async",
                    loading: "lazy",
                    className: "h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.012]"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col p-6 sm:p-7", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.16em] text-[#0284c7]", children: mod.badge }),
              /* @__PURE__ */ jsx("h3", { className: "mt-1.5 font-serif text-2xl font-semibold text-slate-900", children: /* @__PURE__ */ jsx(Link, { href: mod.href, className: "hover:text-[#0284c7]", children: mod.name }) }),
              /* @__PURE__ */ jsx("p", { className: "mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base", children: mod.desc }),
              /* @__PURE__ */ jsx("ul", { className: "mt-4 space-y-1.5", children: mod.highlights.map((h) => /* @__PURE__ */ jsxs(
                "li",
                {
                  className: "flex items-start gap-2 text-xs text-slate-700 sm:text-sm",
                  children: [
                    /* @__PURE__ */ jsx(FiCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]" }),
                    /* @__PURE__ */ jsx("span", { children: h })
                  ]
                },
                h
              )) }),
              /* @__PURE__ */ jsx("div", { className: "mt-6 pt-2", children: /* @__PURE__ */ jsxs(
                Link,
                {
                  href: mod.href,
                  className: "inline-flex items-center gap-2 text-sm font-semibold text-[#072030] group-hover:text-[#0284c7]",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Abrir página dedicada" }),
                    /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                  ]
                }
              ) })
            ] })
          ]
        },
        mod.slug
      )) }),
      /* @__PURE__ */ jsx("div", { className: "mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3", children: newModules.slice(2, 5).map((mod) => /* @__PURE__ */ jsxs(
        "article",
        {
          className: "group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md",
          children: [
            /* @__PURE__ */ jsx(
              Link,
              {
                href: mod.href,
                className: "block aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100",
                children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: mod.image,
                    alt: mod.imageAlt || mod.name,
                    title: `SIGESC Comercial — ${mod.name}`,
                    width: 1440,
                    height: 900,
                    decoding: "async",
                    loading: "lazy",
                    className: "h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.015]"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col p-6", children: [
              /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284c7]", children: mod.badge }),
              /* @__PURE__ */ jsx("h3", { className: "mt-1.5 font-serif text-xl font-semibold text-slate-900", children: /* @__PURE__ */ jsx(Link, { href: mod.href, className: "hover:text-[#0284c7]", children: mod.name }) }),
              /* @__PURE__ */ jsx("p", { className: "mt-2 flex-1 text-sm leading-relaxed text-slate-600", children: mod.desc }),
              /* @__PURE__ */ jsxs(
                Link,
                {
                  href: mod.href,
                  className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] group-hover:text-[#0284c7]",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Ver detalhes e ecrãs" }),
                    /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                  ]
                }
              )
            ] })
          ]
        },
        mod.slug
      )) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-white py-16 sm:py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]", children: "Ecossistema SIGESC Angola" }),
          /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[#0b1e2d] sm:text-4xl", children: "8 plataformas especializadas para cada sector económico" }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-slate-600 sm:text-lg", children: "Comércio, Saúde, Medicina Dentária, Ensino, Hotelaria, Antifraude Bancária, API Fiscal para Programadores e Contabilidade Multiempresa PGC." })
        ] }),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/produtos",
            className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#072030] hover:underline",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Explorar catálogo de produtos" }),
              /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4", children: ecosystemProducts.map((prod) => {
        const Icon = prod.icon;
        return /* @__PURE__ */ jsxs(
          Link,
          {
            href: prod.href,
            className: "group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-md",
            children: [
              /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: prod.image,
                  alt: `${prod.name} — ${prod.tagline} (Software SIGESC Angola)`,
                  title: prod.name,
                  width: 1440,
                  height: 900,
                  decoding: "async",
                  loading: "lazy",
                  className: "h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.02]"
                }
              ) }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col p-5", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284c7]", children: prod.sector }),
                  /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4 text-slate-400 group-hover:text-[#0284c7]" })
                ] }),
                /* @__PURE__ */ jsx("h3", { className: "mt-1.5 font-serif text-lg font-semibold text-slate-900 group-hover:text-[#0284c7]", children: prod.name }),
                /* @__PURE__ */ jsx("p", { className: "mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm", children: prod.tagline }),
                /* @__PURE__ */ jsxs("span", { className: "mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#072030] group-hover:text-[#0284c7]", children: [
                  /* @__PURE__ */ jsx("span", { children: "Ver produto" }),
                  /* @__PURE__ */ jsx(FiArrowRight, { className: "h-3.5 w-3.5" })
                ] })
              ] })
            ]
          },
          prod.slug
        );
      }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "border-y border-slate-200 bg-[#f3f7fa] py-16 sm:py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]", children: "Gestão 360° da empresa" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold text-[#0b1e2d] sm:text-4xl", children: "Módulos clássicos e operacionais renovados na mesma base de dados" }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-slate-600", children: "Faturação, Tesouraria, RH (IRT/INSS), Gestão de Stock, Compras, Ponto de Venda, E-Commerce, CRM, Telefonia Cloud, Contratos e Relatórios com interface moderna e dados unificados." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: [...newModules.slice(5), ...coreModules].map((mod) => {
        const Icon = mod.icon;
        return /* @__PURE__ */ jsxs(
          Link,
          {
            href: mod.href,
            className: "group flex items-start gap-4 rounded-xl border border-slate-200/90 bg-white p-5 transition hover:border-slate-300 hover:shadow-sm",
            children: [
              /* @__PURE__ */ jsx("span", { className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#072030] text-white transition group-hover:bg-[#0284c7]", children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" }) }),
              /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsx("h3", { className: "font-serif text-base font-semibold text-slate-900 group-hover:text-[#0284c7]", children: mod.name }),
                /* @__PURE__ */ jsx("p", { className: "mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm", children: mod.desc })
              ] })
            ]
          },
          mod.slug
        );
      }) }),
      /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/solutions",
            className: "inline-flex items-center gap-2 rounded-md bg-[#072030] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0c3148]",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Explorar catálogo completo de 21 módulos" }),
              /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
            ]
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/prices",
            className: "inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50",
            children: /* @__PURE__ */ jsx("span", { children: "Consultar planos e preços" })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-white py-16 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]", children: "Utilitários públicos gratuitos" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold text-[#0b1e2d]", children: "Ferramentas fiscais gratuitas para empresários e contabilistas em Angola" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-5", children: FREE_TOOLS.map((tool) => /* @__PURE__ */ jsxs(
        Link,
        {
          href: tool.href,
          className: "group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-slate-300 hover:bg-white hover:shadow-sm",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "font-serif text-base font-semibold text-slate-900 group-hover:text-[#0284c7]", children: tool.title }),
              /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs leading-relaxed text-slate-600", children: tool.desc })
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#072030] group-hover:text-[#0284c7]", children: [
              /* @__PURE__ */ jsx("span", { children: "Usar grátis" }),
              /* @__PURE__ */ jsx(FiArrowRight, { className: "h-3.5 w-3.5" })
            ] })
          ]
        },
        tool.href
      )) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "bg-[#072030] py-16 text-white", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "grid items-center gap-8 lg:grid-cols-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]", children: "Programa Oficial de Parceria SIGESC Angola" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold sm:text-4xl", children: "Revenda com licenças ilimitadas por 40.000 Kz/mês ou ganhe 30% como Freelancer" }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 max-w-2xl text-base text-white/80", children: "Ideal para empresas de TI, consultores, contabilistas e comerciais em todas as 18 províncias de Angola." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3.5 lg:col-span-4 lg:justify-end", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/parceria",
            className: "inline-flex items-center gap-2 rounded-md bg-[#0284c7] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0369a1]",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Conhecer Programa de Parceria" }),
              /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: SIGESC_WHATSAPP_URL,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10",
            children: [
              /* @__PURE__ */ jsx("span", { children: "WhatsApp" }),
              /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx("div", { className: "h-32 bg-slate-50" }), children: /* @__PURE__ */ jsx(CEOSection, {}) }),
    /* @__PURE__ */ jsx(Suspense, { fallback: /* @__PURE__ */ jsx("div", { className: "h-32 bg-white" }), children: /* @__PURE__ */ jsx(Contacts, { auth }) }),
    zoomScreen && /* @__PURE__ */ jsx(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": zoomScreen.title,
        onClick: () => setZoomScreen(null),
        className: "fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8",
        children: /* @__PURE__ */ jsxs(
          "div",
          {
            onClick: (e) => e.stopPropagation(),
            className: "relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-xl bg-white shadow-2xl",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-b border-slate-200 px-5 py-3.5", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("h3", { className: "text-sm font-semibold text-slate-900 sm:text-base", children: [
                    "SIGESC Comercial — ",
                    zoomScreen.title
                  ] }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: zoomScreen.caption })
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setZoomScreen(null),
                    "aria-label": "Fechar",
                    className: "rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900",
                    children: /* @__PURE__ */ jsx(FiX, { className: "h-5 w-5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("div", { className: "max-h-[calc(92vh-4.5rem)] overflow-auto bg-slate-100 p-2 sm:p-4", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: zoomScreen.src,
                  alt: zoomScreen.alt,
                  title: zoomScreen.title,
                  width: 1440,
                  height: 900,
                  className: "mx-auto h-auto max-w-full rounded border border-slate-200"
                }
              ) })
            ]
          }
        )
      }
    )
  ] });
};
function DashboardPage(props) {
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo: props.seo,
        fallbackTitle: "SIGESC — Software de Faturação Certificado AGT FE/323/AGT/2026 e Ecossistema de Gestão em Angola",
        fallbackDescription: "ERP SIGESC Comercial certificado pela AGT (FE/323/AGT/2026) com Faturação Eletrónica, PDV, Restauração, IA Copilot, WhatsApp Inbox e ecossistema completo em Angola."
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "relative min-h-screen bg-white", children: [
      /* @__PURE__ */ jsx(HeaderComponent, { auth: props.auth }),
      /* @__PURE__ */ jsx(Demonstration, { auth: props.auth }),
      /* @__PURE__ */ jsx(FooterComponent, {})
    ] })
  ] }) });
}
export {
  DashboardPage as default
};
