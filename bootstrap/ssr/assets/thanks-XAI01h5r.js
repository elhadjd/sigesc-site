import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { Link } from "@inertiajs/react";
import { FaInstagram, FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa6";
import { g as getCookieConsent, H as HeaderComponent, F as FooterComponent } from "./Header-CMTQ6ij1.js";
import { S as SeoHead } from "./SeoHead-D8rSQgYV.js";
import { U as UserLoggedProvider, F as FormStateProvider } from "./stateForm-Bu3iJ9Yg.js";
import "axios";
import "react-icons/ai";
import "react-icons/bi";
import "react-icons/bs";
import "framer-motion";
import "./index-DJUNAe3r.js";
import "react-toastify";
import "react-icons/ri";
import "react-icons/fi";
import "react-helmet";
function DownloadThanks(props) {
  useEffect(() => {
    const consent = getCookieConsent();
    if (!(consent == null ? void 0 : consent.marketing) || typeof window === "undefined")
      return;
    const w = window;
    w._linkedin_partner_id = "6855762";
    w._linkedin_data_partner_ids = w._linkedin_data_partner_ids || [];
    if (!w._linkedin_data_partner_ids.includes("6855762")) {
      w._linkedin_data_partner_ids.push("6855762");
      if (!w.lintrk) {
        w.lintrk = function(a, b) {
          w.lintrk.q.push([a, b]);
        };
        w.lintrk.q = [];
      }
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.async = true;
      script.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
      document.head.appendChild(script);
    }
  }, []);
  return /* @__PURE__ */ jsx(UserLoggedProvider, { children: /* @__PURE__ */ jsxs(FormStateProvider, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        seo: props.seo,
        fallbackTitle: "Obrigado por escolher o SIGESC | Angola",
        fallbackDescription: "Obrigado por iniciar a utilização do SIGESC. A nossa equipa em Luanda está disponível para apoiar a sua empresa."
      }
    ),
    /* @__PURE__ */ jsx(HeaderComponent, { auth: props.auth }),
    /* @__PURE__ */ jsx("main", { className: "bg-[#f4f7fa] py-20 px-4", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-12", children: [
      /* @__PURE__ */ jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#00a5cf] text-2xl font-bold text-white", children: "S" }),
      /* @__PURE__ */ jsx("h1", { className: "font-serif text-3xl font-semibold text-[#072030] sm:text-4xl", children: "Obrigado por escolher o SIGESC!" }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 text-base leading-relaxed text-slate-600", children: "A nossa equipa técnica e comercial em Angola está disponível para apoiar a instalação, configuração das séries fiscais eletrónicas AGT e formação da sua equipa." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap justify-center gap-3", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/contact?intent=demo",
            className: "rounded-lg bg-[#00a5cf] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0090b5]",
            children: "Pedir apoio na instalação"
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/solutions",
            className: "rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400",
            children: "Explorar os 19 módulos"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 border-t border-slate-100 pt-6 text-sm text-slate-500", children: [
        /* @__PURE__ */ jsx("p", { children: "Acompanhe o SIGESC nas redes oficiais:" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 flex justify-center gap-4 text-lg", children: [
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "https://www.facebook.com/Sisgesc",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "Facebook SIGESC",
              className: "text-slate-500 transition hover:text-[#00a5cf]",
              children: /* @__PURE__ */ jsx(FaFacebook, {})
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "https://www.instagram.com/sigesc_ao/",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "Instagram SIGESC",
              className: "text-slate-500 transition hover:text-[#00a5cf]",
              children: /* @__PURE__ */ jsx(FaInstagram, {})
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "https://www.youtube.com/@sigescTech",
              target: "_blank",
              rel: "noopener noreferrer",
              "aria-label": "YouTube SIGESC",
              className: "text-slate-500 transition hover:text-[#00a5cf]",
              children: /* @__PURE__ */ jsx(FaYoutube, {})
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(FooterComponent, {})
  ] }) });
}
export {
  DownloadThanks as default
};
