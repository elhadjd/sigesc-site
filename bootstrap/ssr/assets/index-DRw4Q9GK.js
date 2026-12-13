import { jsx, jsxs } from "react/jsx-runtime";
import { a as SIGESC_AGT_CERT_NUMBER, d as decorateOutboundUrl, i as buildContextualWhatsAppUrl, S as SIGESC_ADMIN_LOGIN_URL, H as HeaderComponent, F as FooterComponent } from "./Header-CMTQ6ij1.js";
import { Link } from "@inertiajs/react";
import { FaWhatsapp } from "react-icons/fa";
import { FiShield, FiCheckCircle, FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { S as SeoHead } from "./SeoHead-D8rSQgYV.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import "react";
import "axios";
import "react-icons/ai";
import "react-icons/bi";
import "react-icons/bs";
import "framer-motion";
import "./index-DJUNAe3r.js";
import "react-toastify";
import "react-icons/fa6";
import "react-icons/ri";
import "react-helmet";
function Payment({
  email,
  fiscalIdentification
}) {
  const whatsappMsg = `Olá equipa SIGESC! Gostaria de regularizar/renovar a subscrição da minha empresa${fiscalIdentification ? ` (NIF: ${fiscalIdentification})` : ""}${email ? ` (${email})` : ""}.`;
  return /* @__PURE__ */ jsx("section", { className: "bg-[#f4f7fa] py-16 sm:py-24", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-4xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm", children: [
    /* @__PURE__ */ jsxs("div", { className: "bg-[#072030] px-7 py-8 text-white sm:px-10", children: [
      /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded border border-amber-300/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-200", children: [
        /* @__PURE__ */ jsx(FiShield, { className: "h-3.5 w-3.5" }),
        "Subscrições SIGESC Angola · AGT ",
        SIGESC_AGT_CERT_NUMBER
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "mt-4 font-serif text-2xl font-semibold sm:text-4xl", children: "Renovação e Pagamento de Subscrição em Kwanzas" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2.5 text-sm text-slate-300 sm:text-base", children: "Para máxima segurança fiscal e emissão imediata da sua fatura-recibo certificada pela AGT, as renovações são efetuadas diretamente no painel da sua empresa ou com acompanhamento comercial via IBAN / Multicaixa." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6 p-7 sm:p-10", children: [
      (fiscalIdentification || email) && /* @__PURE__ */ jsxs("div", { className: "rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-sm text-slate-800", children: [
        /* @__PURE__ */ jsx("p", { className: "font-semibold text-[#072030]", children: "Dados identificados para renovação:" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-xs sm:text-sm", children: [
          fiscalIdentification && /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("strong", { children: "NIF:" }),
            " ",
            fiscalIdentification
          ] }),
          email && /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("strong", { children: "E-mail:" }),
            " ",
            email
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-4 sm:grid-cols-3", children: [
        {
          title: "Transferência IBAN",
          desc: "BAI, BFA, Millennium Atlântico e BIC em Kwanzas (AOA)."
        },
        {
          title: "Multicaixa & Express",
          desc: "Referência Multicaixa ou confirmação rápida com comprovativo."
        },
        {
          title: "Fatura Certificada AGT",
          desc: "Ativação imediata dos utilizadores e emissão de recibo oficial."
        }
      ].map((item) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "rounded-xl border border-slate-200 bg-slate-50/70 p-4",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm font-semibold text-[#072030]", children: [
              /* @__PURE__ */ jsx(FiCheckCircle, { className: "h-4 w-4 shrink-0 text-[#00a5cf]" }),
              /* @__PURE__ */ jsx("span", { children: item.title })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-xs leading-relaxed text-slate-600", children: item.desc })
          ]
        },
        item.title
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3.5 border-t border-slate-200 pt-6", children: [
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: decorateOutboundUrl(SIGESC_ADMIN_LOGIN_URL),
            target: "_blank",
            rel: "noopener noreferrer",
            className: "inline-flex items-center gap-2 rounded-lg bg-[#00a5cf] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0090b5]",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Renovar no Painel SIGESC" }),
              /* @__PURE__ */ jsx(FiArrowUpRight, { className: "h-4 w-4" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: buildContextualWhatsAppUrl(whatsappMsg),
            target: "_blank",
            rel: "noopener noreferrer",
            className: "inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500",
            children: [
              /* @__PURE__ */ jsx(FaWhatsapp, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsx("span", { children: "Enviar comprovativo no WhatsApp" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/prices",
            className: "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950",
            children: [
              /* @__PURE__ */ jsx("span", { children: "Consultar planos" }),
              /* @__PURE__ */ jsx(FiArrowRight, { className: "h-4 w-4" })
            ]
          }
        )
      ] })
    ] })
  ] }) }) });
}
function PaymentsPage(props) {
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo: props.seo || {
          title: "Renovação de Subscrição | SIGESC Angola",
          robots: "noindex,nofollow"
        }
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth: props.auth }),
    /* @__PURE__ */ jsx("main", { children: /* @__PURE__ */ jsx(
      Payment,
      {
        email: props.email,
        fiscalIdentification: props.fiscalIdentification
      }
    ) }),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  PaymentsPage as default
};
