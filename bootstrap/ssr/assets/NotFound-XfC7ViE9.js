import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { FiArrowRight } from "react-icons/fi";
import { H as HeaderComponent, F as FooterComponent } from "./Header-CMTQ6ij1.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import { S as SeoHead } from "./SeoHead-D8rSQgYV.js";
import "react";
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
function NotFoundPage({
  auth,
  seo
}) {
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo: seo || {
          title: "Página não encontrada (404) | SIGESC Angola",
          description: "A página solicitada não foi encontrada no portal oficial do SIGESC.",
          robots: "noindex,nofollow"
        }
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth }),
    /* @__PURE__ */ jsx("main", { className: "bg-[#072030] py-24 text-white sm:py-32", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("p", { className: "font-mono text-sm font-bold uppercase tracking-[0.22em] text-[#7dd3fc]", children: "Erro 404 · Página não encontrada" }),
      /* @__PURE__ */ jsx("h1", { className: "mt-4 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl", children: "O endereço que procura não está disponível" }),
      /* @__PURE__ */ jsx("p", { className: "mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg", children: "Pode ter sido movido durante a modernização do portal oficial do SIGESC. Utilize os atalhos abaixo para continuar a explorar os nossos produtos e soluções em Angola." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-wrap items-center justify-center gap-3.5", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/",
            className: "inline-flex items-center gap-2 rounded-md bg-[#00a5cf] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0090b5]",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Voltar ao Início" }),
              /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
            ]
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/produtos",
            className: "inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10",
            children: /* @__PURE__ */ jsx("span", { children: "Conhecer os 8 Produtos" })
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/solutions",
            className: "inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10",
            children: /* @__PURE__ */ jsx("span", { children: "Ver 19 Módulos" })
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/contact",
            className: "inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10",
            children: /* @__PURE__ */ jsx("span", { children: "Contactar Equipa" })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  NotFoundPage as default
};
