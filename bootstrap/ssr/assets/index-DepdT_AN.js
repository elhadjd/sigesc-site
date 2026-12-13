import { jsx, jsxs } from "react/jsx-runtime";
import Contacts from "./index-DSW84hvZ.js";
import { H as HeaderComponent, a as SIGESC_AGT_CERT_NUMBER, F as FooterComponent } from "./Header-CMTQ6ij1.js";
import { S as SeoHead } from "./SeoHead-D8rSQgYV.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import "react";
import "@inertiajs/react";
import "react-icons/fa";
import "react-icons/fi";
import "react-toastify";
import "axios";
import "react-icons/ai";
import "react-icons/bi";
import "react-icons/bs";
import "framer-motion";
import "./index-DJUNAe3r.js";
import "react-icons/fa6";
import "react-icons/ri";
import "react-helmet";
function ContactPage(props) {
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo: props.seo,
        fallbackTitle: "Contacto & Demonstração | SIGESC Angola",
        fallbackDescription: "Fale com a equipa comercial do SIGESC em Luanda, Angola. Agende uma demonstração dos 8 produtos, peça proposta em Kwanzas ou candidate-se a parceiro."
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth: props.auth }),
    /* @__PURE__ */ jsxs("main", { className: "bg-[#f4f7fa]", children: [
      /* @__PURE__ */ jsx("section", { className: "bg-[#072030] py-14 text-white sm:py-20", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ jsxs("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]", children: [
          "Contacto Comercial & Suporte · AGT ",
          SIGESC_AGT_CERT_NUMBER
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-5xl", children: "Agende uma demonstração ou fale com a equipa SIGESC em Angola" }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 max-w-2xl text-base text-slate-300 sm:text-lg", children: "Apoiamos PME, grandes empresas, clínicas, escolas, hotéis e parceiros revendedores na implementação rápida e certificada do ecossistema SIGESC." })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "py-10 sm:py-14", children: /* @__PURE__ */ jsx(Contacts, { compact: false, auth: props.auth, prefill: props.prefill }) })
    ] }),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  ContactPage as default
};
