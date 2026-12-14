import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { H as HeaderComponent, F as FooterComponent } from "./Header-CKjbPjGH.js";
import { S as SeoHead } from "./SeoHead-CIggeg4_.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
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
import "react-icons/fi";
import "react-helmet";
const LEARNING_GUIDES = [
  {
    title: "Como configurar e operar o Ponto de Venda (PDV) no SIGESC",
    description: "Guia prático para vendas rápidas de balcão, modo offline e modo Restauração.",
    link: "/modules/ponto-de-venda",
    external: false,
    cta: "Ler guia do PDV →"
  },
  {
    title: "Faturação Eletrónica Certificada pela AGT (FE/323/AGT/2026)",
    description: "Como registar séries fiscais eletrónicas, validar NIFs e exportar o ficheiro SAF-T (AO).",
    link: "/modules/faturacao-eletronica-agt",
    external: false,
    cta: "Explorar guia fiscal →"
  },
  {
    title: "Calculadoras Fiscais Angola (IVA 14%, IRT OGE 2026 e Retenção)",
    description: "Simule impostos angolanos gratuitamente com base na legislação em vigor.",
    link: "/calculadoras",
    external: false,
    cta: "Abrir calculadoras →"
  },
  {
    title: "Vídeo de Introdução ao Ecossistema SIGESC",
    description: "Apresentação em vídeo para novos utilizadores e equipas comerciais em Angola.",
    link: "https://www.youtube.com/watch?v=pwB3Reib6u0",
    external: true,
    cta: "Assistir vídeo →"
  }
];
function LearningCenter(props) {
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo: props.seo,
        fallbackTitle: "Centro de Aprendizagem | SIGESC Angola",
        fallbackDescription: "Guias práticos e materiais formativos para operar o SIGESC Comercial, PDV e Faturação Eletrónica AGT em Angola."
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth: props.auth }),
    /* @__PURE__ */ jsx("main", { className: "bg-[#f4f7fa] py-14 sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-3xl font-semibold text-[#072030] sm:text-4xl", children: "Centro de Aprendizagem SIGESC" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 max-w-2xl text-base text-slate-600", children: "Materiais e guias rápidos para tirar o máximo partido do seu software de gestão em Angola." }),
      /* @__PURE__ */ jsx("div", { className: "mt-8 grid grid-cols-1 gap-6 md:grid-cols-2", children: LEARNING_GUIDES.map((item) => /* @__PURE__ */ jsxs(
        "article",
        {
          className: "flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md",
          children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h2", { className: "font-serif text-xl font-semibold text-slate-900", children: item.title }),
              /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-slate-600", children: item.description })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "mt-5", children: item.external ? /* @__PURE__ */ jsx(
              "a",
              {
                href: item.link,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-sm font-semibold text-[#00a5cf] hover:underline",
                children: item.cta
              }
            ) : /* @__PURE__ */ jsx(
              Link,
              {
                href: item.link,
                className: "text-sm font-semibold text-[#00a5cf] hover:underline",
                children: item.cta
              }
            ) })
          ]
        },
        item.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  LearningCenter as default
};
