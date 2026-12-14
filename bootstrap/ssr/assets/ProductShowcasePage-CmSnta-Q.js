import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useMemo, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { t as trackEvent, H as HeaderComponent, i as buildContextualWhatsAppUrl, F as FooterComponent, d as decorateOutboundUrl } from "./Header-CKjbPjGH.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import { S as SeoHead } from "./SeoHead-CIggeg4_.js";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiCheck, FiChevronDown, FiArrowRight, FiX, FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
function ActionButton({
  cta,
  variant,
  productSlug
}) {
  const className = variant === "primary" ? "inline-flex items-center justify-center gap-2 rounded-md bg-[var(--pd-accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--pd-accent-hover)]" : variant === "light" ? "inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-semibold text-[var(--pd-deep)] shadow-sm transition hover:bg-slate-100" : "inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/12";
  if (cta.external || cta.href.startsWith("http")) {
    const finalHref = cta.href.includes("wa.me/") ? cta.href : decorateOutboundUrl(cta.href, productSlug ? { product: productSlug } : void 0);
    return /* @__PURE__ */ jsxs(
      "a",
      {
        href: finalHref,
        target: "_blank",
        rel: "noopener noreferrer",
        className,
        children: [
          /* @__PURE__ */ jsx("span", { children: cta.label }),
          /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxs(Link, { href: cta.href, className, children: [
    /* @__PURE__ */ jsx("span", { children: cta.label }),
    /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
  ] });
}
function BrowserWindowFrame({
  shot,
  host,
  onZoom,
  priority = false
}) {
  const displayHost = shot.route_hint || host;
  return /* @__PURE__ */ jsxs("figure", { className: "m-0 w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-[0_22px_50px_-22px_rgba(15,23,42,0.28)]", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-slate-100/95 px-3 py-2.5 sm:px-3.5", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 items-center gap-1.5", children: [
        /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-rose-400/80" }),
        /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-amber-400/80" }),
        /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-emerald-400/80" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "min-w-0 flex-1 truncate rounded-md border border-slate-200/80 bg-white px-2.5 py-0.5 text-center font-mono text-[11px] font-medium text-slate-600", children: displayHost }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => onZoom(shot),
          "aria-label": `Ampliar ecrã: ${shot.title}`,
          className: "inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-200/70 hover:text-slate-900",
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
        onClick: () => onZoom(shot),
        className: "group relative block w-full bg-slate-50 text-left focus:outline-none",
        children: /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] w-full overflow-hidden bg-slate-100", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: shot.src,
            alt: shot.alt,
            title: shot.title,
            width: 1440,
            height: 900,
            decoding: "async",
            loading: priority ? "eager" : "lazy",
            className: "h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.008]"
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxs("figcaption", { className: "sr-only", children: [
      shot.title,
      " — ",
      shot.alt,
      ". ",
      shot.summary
    ] })
  ] });
}
function ProductShowcasePage({
  auth,
  seo,
  product,
  siblingProducts = [],
  catalogContext
}) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const ctx = catalogContext || {
    breadcrumbLabel: "Ecossistema SIGESC",
    breadcrumbHref: "/produtos",
    siblingKicker: "Ecossistema completo",
    siblingHeading: "Conheça os outros produtos SIGESC",
    siblingAllLabel: "Ver todos os 8 produtos",
    siblingAllHref: "/produtos"
  };
  const shots = ((_a = product.screenshots) == null ? void 0 : _a.length) ? product.screenshots : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxShot, setLightboxShot] = useState(null);
  const groups = useMemo(() => {
    const distinct = [];
    const map = /* @__PURE__ */ new Map();
    shots.forEach((shot, idx) => {
      if (!shot.group)
        return;
      const existingPos = map.get(shot.group);
      if (existingPos === void 0) {
        map.set(shot.group, distinct.length);
        distinct.push({ name: shot.group, count: 1, firstIndex: idx });
      } else {
        distinct[existingPos].count += 1;
      }
    });
    return distinct.length > 1 ? distinct : [];
  }, [shots]);
  const activeShot = shots[activeIndex] || shots[0];
  const activeGroup = (activeShot == null ? void 0 : activeShot.group) || (((_b = groups[0]) == null ? void 0 : _b.name) ?? null);
  const visibleShotsWithIndex = useMemo(() => {
    if (groups.length === 0 || !activeGroup) {
      return shots.map((shot, globalIdx) => ({ shot, globalIdx }));
    }
    return shots.map((shot, globalIdx) => ({ shot, globalIdx })).filter(({ shot }) => shot.group === activeGroup);
  }, [shots, groups, activeGroup]);
  const heroShot = shots[0];
  const host = product.browser_host || "sisgesc.net";
  const primaryCta = product.primary_cta || {
    label: "Experimentar agora",
    href: product.product_url,
    external: true
  };
  const secondaryCta = product.secondary_cta || {
    label: "Agendar demonstração",
    href: `/contact?intent=demo&product=${encodeURIComponent(product.slug)}`,
    external: false
  };
  useEffect(() => {
    setActiveIndex(0);
    trackEvent(
      "view_product",
      {
        product_slug: product.slug,
        product_name: product.name,
        category: ctx.breadcrumbLabel
      },
      `view_product:${product.slug}`,
      6e4
    );
  }, [product.slug, product.name, ctx.breadcrumbLabel]);
  useEffect(() => {
    if (!lightboxShot)
      return;
    const onKey = (e) => {
      if (e.key === "Escape")
        setLightboxShot(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxShot]);
  const findShot = (key, fallbackIdx) => {
    return shots.find((s) => s.key === key) || shots[fallbackIdx % Math.max(shots.length, 1)];
  };
  const goPrevShot = () => {
    setActiveIndex((prev) => (prev - 1 + shots.length) % Math.max(shots.length, 1));
  };
  const goNextShot = () => {
    setActiveIndex((prev) => (prev + 1) % Math.max(shots.length, 1));
  };
  const cssVars = {
    "--pd-ink": ((_c = product.theme) == null ? void 0 : _c.ink) || "#0f202a",
    "--pd-deep": ((_d = product.theme) == null ? void 0 : _d.deep) || "#082433",
    "--pd-accent": ((_e = product.theme) == null ? void 0 : _e.accent) || "#0284c7",
    "--pd-accent-hover": ((_f = product.theme) == null ? void 0 : _f.accent_hover) || "#0369a1",
    "--pd-accent-light": ((_g = product.theme) == null ? void 0 : _g.accent_light) || "#7dd3fc",
    "--pd-mist": ((_h = product.theme) == null ? void 0 : _h.mist) || "#f3f7f9"
  };
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo,
        fallbackTitle: `${product.name} | Ecossistema SIGESC Angola`,
        fallbackDescription: product.description
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth }),
    /* @__PURE__ */ jsxs(
      "main",
      {
        id: `product-${product.slug}`,
        className: "overflow-x-clip text-[var(--pd-ink)] antialiased",
        style: cssVars,
        children: [
          /* @__PURE__ */ jsx("section", { className: "bg-[var(--pd-deep)] pt-24 pb-16 text-white sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
            /* @__PURE__ */ jsxs(
              "nav",
              {
                "aria-label": "Breadcrumb",
                className: "mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-white/60",
                children: [
                  /* @__PURE__ */ jsx(Link, { href: "/", className: "transition hover:text-white", children: "Início" }),
                  /* @__PURE__ */ jsx("span", { children: "/" }),
                  /* @__PURE__ */ jsx(Link, { href: ctx.breadcrumbHref, className: "transition hover:text-white", children: ctx.breadcrumbLabel }),
                  /* @__PURE__ */ jsx("span", { children: "/" }),
                  /* @__PURE__ */ jsx("span", { className: "text-white/90", children: product.name })
                ]
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "grid items-center gap-10 lg:grid-cols-12 lg:gap-12", children: [
              /* @__PURE__ */ jsxs("div", { className: "min-w-0 lg:col-span-5", children: [
                /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent-light)]", children: product.kicker || product.sector || "Ecossistema SIGESC Angola" }),
                /* @__PURE__ */ jsx("h1", { className: "mt-3 font-serif text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem]", children: product.headline }),
                /* @__PURE__ */ jsx("p", { className: "mt-5 text-base leading-relaxed text-white/80 sm:text-lg", children: product.lead }),
                /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-3.5", children: [
                  /* @__PURE__ */ jsx(
                    ActionButton,
                    {
                      cta: primaryCta,
                      variant: "primary",
                      productSlug: product.slug
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    ActionButton,
                    {
                      cta: secondaryCta,
                      variant: "secondary",
                      productSlug: product.slug
                    }
                  )
                ] }),
                product.badge && /* @__PURE__ */ jsx("p", { className: "mt-5 text-xs font-medium text-white/60", children: product.badge })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "min-w-0 lg:col-span-7", children: heroShot && /* @__PURE__ */ jsxs(Fragment, { children: [
                /* @__PURE__ */ jsx(
                  BrowserWindowFrame,
                  {
                    shot: heroShot,
                    host,
                    onZoom: setLightboxShot,
                    priority: true
                  }
                ),
                shots.length > 1 && /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center justify-between text-xs text-white/70", children: [
                  /* @__PURE__ */ jsx("span", { className: "truncate pr-3", children: heroShot.title }),
                  /* @__PURE__ */ jsxs(
                    "a",
                    {
                      href: "#ecras-reais",
                      className: "shrink-0 font-semibold text-[var(--pd-accent-light)] hover:underline",
                      children: [
                        "Explorar ",
                        shots.length,
                        " ecrãs reais ↓"
                      ]
                    }
                  )
                ] })
              ] }) })
            ] }),
            product.stats && product.stats.length > 0 && /* @__PURE__ */ jsx("div", { className: "mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 sm:grid-cols-4", children: product.stats.map((stat) => /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "font-serif text-xl font-semibold tracking-tight text-white sm:text-2xl", children: stat.value }),
              /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs font-medium text-white/65 sm:text-sm", children: stat.label })
            ] }, stat.label)) })
          ] }) }),
          shots.length > 1 && /* @__PURE__ */ jsx(
            "section",
            {
              id: "ecras-reais",
              className: "border-b border-slate-200/80 bg-[var(--pd-mist)] py-16 sm:py-24",
              children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between gap-4 lg:flex-row lg:items-end", children: [
                  /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
                    /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]", children: "Interface real em produção" }),
                    /* @__PURE__ */ jsxs("h2", { className: "mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[var(--pd-ink)] sm:text-4xl", children: [
                      "Tour estratégico pelos ecrãs do ",
                      product.name
                    ] }),
                    /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-slate-600 sm:text-lg", children: "Navegue pelas áreas funcionais abaixo para inspecionar cada interface real em operação ou clique no ecrã para ampliar em alta resolução (1440×900)." })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 self-start lg:self-auto", children: [
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: goPrevShot,
                        "aria-label": "Ecrã anterior",
                        className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-slate-400 hover:text-slate-950",
                        children: /* @__PURE__ */ jsx(FiChevronLeft, { className: "h-4 w-4" })
                      }
                    ),
                    /* @__PURE__ */ jsxs("span", { className: "px-2 text-xs font-semibold text-slate-600", children: [
                      activeIndex + 1,
                      " / ",
                      shots.length
                    ] }),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: goNextShot,
                        "aria-label": "Próximo ecrã",
                        className: "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-slate-400 hover:text-slate-950",
                        children: /* @__PURE__ */ jsx(FiChevronRight, { className: "h-4 w-4" })
                      }
                    )
                  ] })
                ] }),
                groups.length > 0 && /* @__PURE__ */ jsx(
                  "div",
                  {
                    role: "tablist",
                    "aria-label": "Áreas funcionais",
                    className: "mt-8 flex flex-wrap gap-2 border-b border-slate-200/90 pb-5",
                    children: groups.map((grp) => {
                      const isGrpActive = grp.name === activeGroup;
                      return /* @__PURE__ */ jsxs(
                        "button",
                        {
                          type: "button",
                          role: "tab",
                          "aria-selected": isGrpActive,
                          onClick: () => setActiveIndex(grp.firstIndex),
                          className: `inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${isGrpActive ? "bg-[var(--pd-deep)] text-white shadow-sm" : "border border-slate-300/90 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"}`,
                          children: [
                            /* @__PURE__ */ jsx("span", { children: grp.name }),
                            /* @__PURE__ */ jsx(
                              "span",
                              {
                                className: `rounded-full px-1.5 py-0.5 text-[10px] font-bold ${isGrpActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}`,
                                children: grp.count
                              }
                            )
                          ]
                        },
                        grp.name
                      );
                    })
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "mt-8 grid items-start gap-7 lg:grid-cols-12 lg:gap-9", children: [
                  /* @__PURE__ */ jsx("div", { className: "min-w-0 space-y-2.5 lg:col-span-4", children: visibleShotsWithIndex.map(({ shot, globalIdx }, localIdx) => {
                    const isActive = globalIdx === activeIndex;
                    return /* @__PURE__ */ jsx(
                      "button",
                      {
                        id: `tab-shot-${shot.key}`,
                        type: "button",
                        onClick: () => setActiveIndex(globalIdx),
                        className: `w-full rounded-xl border p-4 text-left transition ${isActive ? "border-[var(--pd-accent)] bg-white shadow-md ring-1 ring-[var(--pd-accent)]/25" : "border-slate-200/90 bg-white/75 hover:border-slate-300 hover:bg-white"}`,
                        children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
                          /* @__PURE__ */ jsx(
                            "span",
                            {
                              className: `mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${isActive ? "bg-[var(--pd-accent)] text-white" : "bg-slate-100 text-slate-500"}`,
                              children: String(localIdx + 1).padStart(2, "0")
                            }
                          ),
                          /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                            /* @__PURE__ */ jsx(
                              "p",
                              {
                                className: `text-sm font-semibold leading-snug ${isActive ? "text-[var(--pd-ink)]" : "text-slate-700"}`,
                                children: shot.title
                              }
                            ),
                            isActive && /* @__PURE__ */ jsx("p", { className: "mt-2 text-xs leading-relaxed text-slate-600", children: shot.summary })
                          ] })
                        ] })
                      },
                      shot.key
                    );
                  }) }),
                  activeShot && /* @__PURE__ */ jsxs("div", { className: "min-w-0 lg:col-span-8", children: [
                    /* @__PURE__ */ jsx(
                      BrowserWindowFrame,
                      {
                        shot: activeShot,
                        host,
                        onZoom: setLightboxShot
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "mt-4 flex flex-col justify-between gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-3 sm:flex-row sm:items-center", children: [
                      /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsx("h3", { className: "text-sm font-semibold text-[var(--pd-ink)] sm:text-base", children: activeShot.title }),
                        /* @__PURE__ */ jsx("p", { className: "mt-0.5 text-xs text-slate-600 sm:text-sm", children: activeShot.summary })
                      ] }),
                      /* @__PURE__ */ jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setLightboxShot(activeShot),
                          className: "inline-flex shrink-0 items-center gap-1.5 rounded-md bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200",
                          children: [
                            /* @__PURE__ */ jsx(FiMaximize2, { className: "h-3.5 w-3.5" }),
                            /* @__PURE__ */ jsx("span", { children: "Ver em ecrã inteiro" })
                          ]
                        }
                      )
                    ] })
                  ] })
                ] })
              ] })
            }
          ),
          product.capabilities && product.capabilities.length > 0 && /* @__PURE__ */ jsx("section", { className: "bg-white py-16 sm:py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "max-w-3xl", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]", children: "Arquitetura funcional" }),
              /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold tracking-[-0.015em] text-[var(--pd-ink)] sm:text-4xl", children: "Desenhado para a realidade operacional de Angola" }),
              /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-slate-600 sm:text-lg", children: product.tagline })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-14 space-y-20 sm:mt-16 sm:space-y-24", children: product.capabilities.map((cap, idx) => {
              const shot = findShot(cap.key, idx);
              const reverse = idx % 2 === 1;
              return /* @__PURE__ */ jsxs(
                "div",
                {
                  className: "grid items-center gap-8 lg:grid-cols-12 lg:gap-12",
                  children: [
                    /* @__PURE__ */ jsxs(
                      "div",
                      {
                        className: `min-w-0 lg:col-span-5 ${reverse ? "lg:order-2" : ""}`,
                        children: [
                          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]", children: cap.label || `0${idx + 1} · Fluxo integrado` }),
                          /* @__PURE__ */ jsx("h3", { className: "mt-2.5 font-serif text-2xl font-semibold leading-snug text-[var(--pd-ink)] sm:text-3xl", children: cap.title }),
                          /* @__PURE__ */ jsx("p", { className: "mt-4 text-base leading-relaxed text-slate-600", children: cap.body }),
                          shot && /* @__PURE__ */ jsxs("p", { className: "mt-4 border-t border-slate-200 pt-3 text-xs font-medium text-slate-500", children: [
                            "Ecrã correspondente: ",
                            /* @__PURE__ */ jsx("strong", { className: "text-slate-700", children: shot.title })
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "div",
                      {
                        className: `min-w-0 lg:col-span-7 ${reverse ? "lg:order-1" : ""}`,
                        children: shot && /* @__PURE__ */ jsx(
                          BrowserWindowFrame,
                          {
                            shot,
                            host,
                            onZoom: setLightboxShot
                          }
                        )
                      }
                    )
                  ]
                },
                cap.key
              );
            }) })
          ] }) }),
          /* @__PURE__ */ jsx("section", { className: "border-t border-slate-200/80 bg-[var(--pd-mist)] py-16 sm:py-24", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "grid gap-12 lg:grid-cols-12", children: [
            /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]", children: "O que está incluído" }),
              /* @__PURE__ */ jsxs("h2", { className: "mt-2 font-serif text-2xl font-semibold text-[var(--pd-ink)] sm:text-3xl", children: [
                "Capacidades essenciais do ",
                product.name
              ] }),
              /* @__PURE__ */ jsx("ul", { className: "mt-7 grid gap-3.5 sm:grid-cols-2", children: product.highlights.map((item) => /* @__PURE__ */ jsxs(
                "li",
                {
                  className: "flex items-start gap-3 rounded-lg border border-slate-200/80 bg-white p-4 text-sm leading-relaxed text-slate-700",
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--pd-deep)] text-white", children: /* @__PURE__ */ jsx(FiCheck, { className: "h-3 w-3" }) }),
                    /* @__PURE__ */ jsx("span", { children: item })
                  ]
                },
                item
              )) })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxs("div", { className: "rounded-xl bg-[var(--pd-deep)] p-7 text-white sm:p-8", children: [
              /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent-light)]", children: "Especificações & Ecossistema" }),
              /* @__PURE__ */ jsx("h3", { className: "mt-2 font-serif text-2xl font-semibold", children: "Integração nativa SIGESC" }),
              /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-white/75", children: "Todos os produtos partilham a mesma exigência técnica, segurança de dados e conformidade fiscal em Angola." }),
              product.specs && product.specs.length > 0 && /* @__PURE__ */ jsx("ul", { className: "mt-6 space-y-3 border-t border-white/12 pt-5 text-sm text-white/85", children: product.specs.map((spec) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2.5", children: [
                /* @__PURE__ */ jsx("span", { className: "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--pd-accent-light)]" }),
                /* @__PURE__ */ jsx("span", { children: spec })
              ] }, spec)) }),
              product.integrations && product.integrations.length > 0 && /* @__PURE__ */ jsxs("div", { className: "mt-6 border-t border-white/12 pt-5", children: [
                /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.15em] text-white/60", children: "Ligações com outros produtos SIGESC" }),
                /* @__PURE__ */ jsx("ul", { className: "mt-3 space-y-2.5 text-sm text-white/85", children: product.integrations.map((line) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2.5", children: [
                  /* @__PURE__ */ jsx(FiCheck, { className: "mt-1 h-4 w-4 shrink-0 text-[var(--pd-accent-light)]" }),
                  /* @__PURE__ */ jsx("span", { children: line })
                ] }, line)) })
              ] })
            ] }) })
          ] }) }) }),
          product.faqs && product.faqs.length > 0 && /* @__PURE__ */ jsx("section", { className: "bg-white py-16 sm:py-24", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl px-4 sm:px-6 lg:px-8", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]", children: "Dúvidas frequentes" }),
            /* @__PURE__ */ jsxs("h2", { className: "mt-2 font-serif text-3xl font-semibold text-[var(--pd-ink)] sm:text-4xl", children: [
              "Perguntas sobre o ",
              product.name
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-8 divide-y divide-slate-200 border-y border-slate-200", children: product.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setOpenFaq(isOpen ? null : idx),
                    className: "flex w-full items-center justify-between gap-4 py-5 text-left",
                    children: [
                      /* @__PURE__ */ jsx("span", { className: "text-base font-semibold text-[var(--pd-ink)] sm:text-lg", children: faq.question }),
                      /* @__PURE__ */ jsx(
                        FiChevronDown,
                        {
                          className: `h-5 w-5 shrink-0 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`
                        }
                      )
                    ]
                  }
                ),
                isOpen && /* @__PURE__ */ jsx("p", { className: "pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base", children: faq.answer })
              ] }, faq.question);
            }) })
          ] }) }),
          siblingProducts.length > 0 && /* @__PURE__ */ jsx("section", { className: "border-t border-slate-200 bg-slate-50 py-16 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[var(--pd-accent)]", children: ctx.siblingKicker || "Ecossistema completo" }),
                /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-2xl font-semibold text-[var(--pd-ink)] sm:text-3xl", children: ctx.siblingHeading })
              ] }),
              /* @__PURE__ */ jsxs(
                Link,
                {
                  href: ctx.siblingAllHref,
                  className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--pd-deep)] hover:underline",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: ctx.siblingAllLabel }),
                    /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4", children: siblingProducts.slice(0, 4).map((sib) => /* @__PURE__ */ jsxs(
              Link,
              {
                href: sib.href || `/produtos/${sib.slug}`,
                className: "group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-slate-300 hover:shadow-md",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100", children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: sib.image,
                      alt: `SIGESC — ${sib.name}: ${sib.tagline}`,
                      width: 1440,
                      height: 900,
                      decoding: "async",
                      loading: "lazy",
                      className: "h-full w-full object-contain object-top transition duration-300 group-hover:scale-[1.02]"
                    }
                  ) }),
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col p-5", children: [
                    /* @__PURE__ */ jsx("p", { className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500", children: sib.sector }),
                    /* @__PURE__ */ jsx("h3", { className: "mt-1.5 font-serif text-lg font-semibold text-slate-900 group-hover:text-[var(--pd-accent)]", children: sib.name }),
                    /* @__PURE__ */ jsx("p", { className: "mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600", children: sib.tagline })
                  ] })
                ]
              },
              sib.slug
            )) })
          ] }) }),
          /* @__PURE__ */ jsx("section", { className: "bg-[var(--pd-deep)] py-14 text-white sm:py-16", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
              /* @__PURE__ */ jsxs("h2", { className: "font-serif text-2xl font-semibold sm:text-3xl", children: [
                "Pronto para implementar o ",
                product.name,
                "?"
              ] }),
              /* @__PURE__ */ jsx("p", { className: "mt-2.5 text-sm text-white/75 sm:text-base", children: "Fale com a nossa equipa em Luanda para uma demonstração personalizada, consulte os planos em Kwanzas ou comece imediatamente na plataforma." }),
              /* @__PURE__ */ jsxs("div", { className: "mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-[var(--pd-accent-light)]", children: [
                /* @__PURE__ */ jsx(Link, { href: "/prices", className: "hover:underline", children: "Consultar planos e preços em Kwanzas →" }),
                /* @__PURE__ */ jsx(Link, { href: "/parceria", className: "hover:underline", children: "Programa Parceiro & Revenda →" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3", children: [
              /* @__PURE__ */ jsx(
                ActionButton,
                {
                  cta: primaryCta,
                  variant: "light",
                  productSlug: product.slug
                }
              ),
              /* @__PURE__ */ jsx(
                ActionButton,
                {
                  cta: {
                    label: "Pedir demonstração",
                    href: `/contact?intent=demo&product=${encodeURIComponent(product.slug)}`,
                    external: false
                  },
                  variant: "secondary",
                  productSlug: product.slug
                }
              ),
              /* @__PURE__ */ jsxs(
                "a",
                {
                  href: buildContextualWhatsAppUrl(
                    `Olá! Vim da página ${product.name} em sisgesc.net e gostaria de falar com a equipa comercial.`
                  ),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500",
                  children: [
                    /* @__PURE__ */ jsx(FaWhatsapp, { className: "h-4 w-4" }),
                    /* @__PURE__ */ jsx("span", { children: "WhatsApp Comercial" })
                  ]
                }
              )
            ] })
          ] }) })
        ]
      }
    ),
    lightboxShot && /* @__PURE__ */ jsx(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": lightboxShot.title,
        onClick: () => setLightboxShot(null),
        className: "fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8",
        children: /* @__PURE__ */ jsxs(
          "div",
          {
            onClick: (e) => e.stopPropagation(),
            className: "relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-xl bg-white shadow-2xl",
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between border-b border-slate-200 px-5 py-3.5", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("h3", { className: "text-sm font-semibold text-slate-900 sm:text-base", children: lightboxShot.title }),
                  /* @__PURE__ */ jsx("p", { className: "text-xs text-slate-500", children: lightboxShot.summary })
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setLightboxShot(null),
                    "aria-label": "Fechar pré-visualização",
                    className: "rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900",
                    children: /* @__PURE__ */ jsx(FiX, { className: "h-5 w-5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("div", { className: "max-h-[calc(92vh-4.5rem)] overflow-auto bg-slate-100 p-2 sm:p-4", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: lightboxShot.src,
                  alt: lightboxShot.alt,
                  title: lightboxShot.title,
                  width: 1440,
                  height: 900,
                  className: "mx-auto h-auto max-w-full rounded border border-slate-200"
                }
              ) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  ProductShowcasePage as P
};
