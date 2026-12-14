import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { usePage, useForm } from "@inertiajs/react";
import { FaWhatsapp } from "react-icons/fa";
import { FiShield, FiMapPin, FiPhone, FiMail, FiClock, FiCheckCircle, FiSend } from "react-icons/fi";
import { ToastContainer, toast } from "react-toastify";
import { h as getStoredAttribution, i as buildContextualWhatsAppUrl, a as SIGESC_AGT_CERT_NUMBER, j as SIGESC_WHATSAPP_DISPLAY, e as ecosystemProducts, t as trackEvent } from "./Header-CKjbPjGH.js";
import "axios";
import "react-icons/ai";
import "react-icons/bi";
import "react-icons/bs";
import "framer-motion";
import "./index-DJUNAe3r.js";
import "./stateForm-Bu3iJ9Yg.js";
import "react-icons/fa6";
import "react-icons/ri";
const INTENT_OPTIONS = [
  { value: "demo", label: "Agendar Demonstração Personalizada" },
  { value: "pricing", label: "Proposta Comercial / Planos & Preços" },
  { value: "partner", label: "Candidatura — Parceiro Oficial (40.000 Kz/mês)" },
  { value: "freelancer", label: "Candidatura — Parceiro Freelancer (30% comissão)" },
  { value: "hardware", label: "Cotação de Equipamentos POS & Impressoras" },
  { value: "desktop", label: "Instalador Desktop / Modo Offline Assistido" },
  { value: "contact", label: "Dúvida Geral ou Suporte Comercial" }
];
function buildDefaultMessage(intent, productSlug, planSlug, cycle) {
  var _a;
  const prodName = ((_a = ecosystemProducts.find((p) => p.slug === productSlug)) == null ? void 0 : _a.name) || (productSlug ? `SIGESC (${productSlug})` : "Ecossistema SIGESC");
  const cycleLabel = cycle === "annual" ? "anual" : cycle === "monthly" ? "mensal" : "";
  switch (intent) {
    case "demo":
      return `Olá equipa SIGESC, gostaria de agendar uma demonstração personalizada do ${prodName} para a nossa empresa em Angola.`;
    case "partner":
      return "Olá equipa SIGESC, tenho interesse em aderir ao Programa Parceiro Oficial (40.000 Kz/mês com licenças ilimitadas cloud e offline) para revenda e implementação em Angola.";
    case "freelancer":
      return "Olá equipa SIGESC, gostaria de me candidatar à modalidade Parceiro Freelancer (30% de comissão sobre indicações comerciais fechadas).";
    case "pricing":
      return `Olá equipa SIGESC, gostaria de receber uma proposta comercial${planSlug ? ` para o plano ${planSlug}` : ""}${cycleLabel ? ` (${cycleLabel})` : ""} no ${prodName}.`;
    case "hardware":
      return "Olá equipa SIGESC, gostaria de solicitar cotação de equipamentos POS compatíveis (impressoras térmicas, leitores de código de barras e terminais).";
    case "desktop":
      return "Olá equipa SIGESC, gostaria de solicitar o instalador Desktop / Offline assistido do SIGESC Comercial para a nossa operação.";
    default:
      return "";
  }
}
function Contacts({
  compact = true,
  prefill
}) {
  var _a, _b, _c, _d, _e, _f, _g;
  const { props } = usePage();
  const [submittedSuccess, setSubmittedSuccess] = useState(null);
  const resolveInitialParams = () => {
    const search = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();
    const rawIntent = ((prefill == null ? void 0 : prefill.intent) || search.get("intent") || "demo").toLowerCase();
    const validIntent = INTENT_OPTIONS.some((o) => o.value === rawIntent) ? rawIntent : "demo";
    const product = ((prefill == null ? void 0 : prefill.product) || search.get("product") || "comercial").toLowerCase();
    const plan = ((prefill == null ? void 0 : prefill.plan) || search.get("plan") || "").toLowerCase();
    const cycle = ((prefill == null ? void 0 : prefill.cycle) || search.get("cycle") || "").toLowerCase();
    return { intent: validIntent, product, plan, cycle };
  };
  const initial = resolveInitialParams();
  const attr = getStoredAttribution();
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    surname: "",
    email: "",
    phone: "",
    company_name: "",
    nif: "",
    lead_type: initial.intent,
    product_slug: initial.product,
    plan_slug: initial.plan,
    billing_cycle: initial.cycle,
    message: buildDefaultMessage(
      initial.intent,
      initial.product,
      initial.plan,
      initial.cycle
    ),
    newsletter: true,
    account: false,
    source_url: typeof window !== "undefined" ? window.location.pathname + window.location.search : "/contact",
    utm_source: attr.utm_source || "",
    utm_medium: attr.utm_medium || "",
    utm_campaign: attr.utm_campaign || "",
    utm_term: attr.utm_term || "",
    utm_content: attr.utm_content || "",
    gclid: attr.gclid || "",
    fbclid: attr.fbclid || ""
  });
  useEffect(() => {
    const latestAttr = getStoredAttribution();
    setData((prev) => ({
      ...prev,
      source_url: window.location.pathname + window.location.search,
      utm_source: latestAttr.utm_source || prev.utm_source,
      utm_medium: latestAttr.utm_medium || prev.utm_medium,
      utm_campaign: latestAttr.utm_campaign || prev.utm_campaign,
      utm_term: latestAttr.utm_term || prev.utm_term,
      utm_content: latestAttr.utm_content || prev.utm_content,
      gclid: latestAttr.gclid || prev.gclid,
      fbclid: latestAttr.fbclid || prev.fbclid
    }));
  }, []);
  const handleIntentChange = (nextIntent) => {
    const autoMsg = buildDefaultMessage(
      nextIntent,
      data.product_slug,
      data.plan_slug,
      data.billing_cycle
    );
    setData((prev) => ({
      ...prev,
      lead_type: nextIntent,
      message: !prev.message || prev.message.startsWith("Olá equipa SIGESC,") ? autoMsg : prev.message
    }));
  };
  const handleProductChange = (nextProduct) => {
    const autoMsg = buildDefaultMessage(
      data.lead_type,
      nextProduct,
      data.plan_slug,
      data.billing_cycle
    );
    setData((prev) => ({
      ...prev,
      product_slug: nextProduct,
      message: !prev.message || prev.message.startsWith("Olá equipa SIGESC,") ? autoMsg : prev.message
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedSuccess(null);
    post("/contact/sendMessage", {
      preserveScroll: true,
      onSuccess: () => {
        trackEvent("generate_lead", {
          lead_type: data.lead_type,
          product_slug: data.product_slug,
          plan_slug: data.plan_slug || void 0,
          billing_cycle: data.billing_cycle || void 0
        });
        const confirmText = "Recebemos o seu pedido! A nossa equipa comercial em Luanda entrará em contacto consigo muito em breve.";
        setSubmittedSuccess(confirmText);
        toast.success(confirmText);
        reset("name", "surname", "email", "phone", "company_name", "nif");
      },
      onError: () => {
        toast.error("Por favor verifique os campos assinalados e tente novamente.");
      }
    });
  };
  const whatsappHref = buildContextualWhatsAppUrl(
    `Olá! Estou na página de contacto em sisgesc.net (${((_a = INTENT_OPTIONS.find((i) => i.value === data.lead_type)) == null ? void 0 : _a.label) || "Comercial"}) e gostaria de atendimento imediato.`
  );
  const generalError = errors["0"];
  return /* @__PURE__ */ jsxs(
    "section",
    {
      id: "contacto-comercial",
      className: compact ? "bg-[#f4f7fa] py-16 sm:py-20" : "py-6",
      children: [
        /* @__PURE__ */ jsx(ToastContainer, { position: "bottom-right" }),
        /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: [
          compact && /* @__PURE__ */ jsxs("div", { className: "mb-10 max-w-2xl", children: [
            /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-[0.2em] text-[#0284c7]", children: "Atendimento Comercial & Demonstrações · Angola" }),
            /* @__PURE__ */ jsx("h2", { className: "mt-2 font-serif text-3xl font-semibold text-[#072030] sm:text-4xl", children: "Fale com um especialista SIGESC em Luanda" }),
            /* @__PURE__ */ jsx("p", { className: "mt-3 text-base text-slate-600", children: "Agende uma demonstração ao vivo para a sua equipa, peça uma proposta corporativa ou candidate-se ao programa de parceria." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid gap-8 lg:grid-cols-12", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-between rounded-2xl bg-[#072030] p-7 text-white sm:p-9 lg:col-span-5", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded border border-amber-300/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-200", children: [
                  /* @__PURE__ */ jsx(FiShield, { className: "h-3.5 w-3.5" }),
                  "AGT ",
                  SIGESC_AGT_CERT_NUMBER
                ] }),
                /* @__PURE__ */ jsx("h3", { className: "mt-4 font-serif text-2xl font-semibold leading-snug text-white sm:text-3xl", children: "Suporte próximo para empresas nas 18 províncias de Angola" }),
                /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm leading-relaxed text-slate-300", children: "Acompanhamos desde a configuração das séries fiscais eletrónicas AGT até à formação presencial ou remota dos seus operadores." }),
                /* @__PURE__ */ jsxs("div", { className: "mt-8 space-y-5 border-t border-white/12 pt-6 text-sm", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3.5", children: [
                    /* @__PURE__ */ jsx("span", { className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7dd3fc]", children: /* @__PURE__ */ jsx(FiMapPin, { className: "h-4 w-4" }) }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("p", { className: "font-semibold text-white", children: "Sede Operacional" }),
                      /* @__PURE__ */ jsx("p", { className: "text-slate-300", children: "Luanda, República de Angola" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3.5", children: [
                    /* @__PURE__ */ jsx("span", { className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7dd3fc]", children: /* @__PURE__ */ jsx(FiPhone, { className: "h-4 w-4" }) }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("p", { className: "font-semibold text-white", children: "Linha Comercial & WhatsApp" }),
                      /* @__PURE__ */ jsx(
                        "a",
                        {
                          href: `tel:+244929147445`,
                          className: "text-slate-200 hover:text-[#7dd3fc]",
                          children: SIGESC_WHATSAPP_DISPLAY
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3.5", children: [
                    /* @__PURE__ */ jsx("span", { className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7dd3fc]", children: /* @__PURE__ */ jsx(FiMail, { className: "h-4 w-4" }) }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("p", { className: "font-semibold text-white", children: "E-mail Comercial" }),
                      /* @__PURE__ */ jsx(
                        "a",
                        {
                          href: "mailto:comercial.sigesc@gmail.com",
                          className: "text-slate-200 hover:text-[#7dd3fc]",
                          children: "comercial.sigesc@gmail.com"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3.5", children: [
                    /* @__PURE__ */ jsx("span", { className: "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7dd3fc]", children: /* @__PURE__ */ jsx(FiClock, { className: "h-4 w-4" }) }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("p", { className: "font-semibold text-white", children: "Horário de Atendimento" }),
                      /* @__PURE__ */ jsx("p", { className: "text-slate-300", children: "Segunda a Sexta, 08h00 – 18h00 (WAT / Luanda)" })
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "mt-8 border-t border-white/12 pt-6", children: [
                /* @__PURE__ */ jsx("p", { className: "text-xs font-medium text-slate-300", children: "Prefere resposta imediata no WhatsApp?" }),
                /* @__PURE__ */ jsxs(
                  "a",
                  {
                    href: whatsappHref,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "mt-3 inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500",
                    children: [
                      /* @__PURE__ */ jsx(FaWhatsapp, { className: "h-5 w-5" }),
                      /* @__PURE__ */ jsx("span", { children: "Falar agora no WhatsApp Comercial" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7", children: [
              (submittedSuccess || ((_b = props.flash) == null ? void 0 : _b.success) || ((_c = props.flash) == null ? void 0 : _c.message)) && /* @__PURE__ */ jsxs(
                "div",
                {
                  role: "status",
                  className: "mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900",
                  children: [
                    /* @__PURE__ */ jsx(FiCheckCircle, { className: "mt-0.5 h-5 w-5 shrink-0 text-emerald-600" }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("p", { className: "font-semibold", children: "Pedido registado com sucesso" }),
                      /* @__PURE__ */ jsx("p", { className: "mt-0.5 text-emerald-800", children: submittedSuccess || ((_d = props.flash) == null ? void 0 : _d.success) || ((_e = props.flash) == null ? void 0 : _e.message) })
                    ] })
                  ]
                }
              ),
              (generalError || ((_f = props.flash) == null ? void 0 : _f.error)) && /* @__PURE__ */ jsx(
                "div",
                {
                  role: "alert",
                  className: "mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800",
                  children: generalError || ((_g = props.flash) == null ? void 0 : _g.error)
                }
              ),
              /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
                /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      "label",
                      {
                        htmlFor: "lead_type",
                        className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                        children: "Tipo de Pedido"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "select",
                      {
                        id: "lead_type",
                        value: data.lead_type,
                        onChange: (e) => handleIntentChange(e.target.value),
                        className: "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20",
                        children: INTENT_OPTIONS.map((opt) => /* @__PURE__ */ jsx("option", { value: opt.value, children: opt.label }, opt.value))
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      "label",
                      {
                        htmlFor: "product_slug",
                        className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                        children: "Produto SIGESC"
                      }
                    ),
                    /* @__PURE__ */ jsxs(
                      "select",
                      {
                        id: "product_slug",
                        value: data.product_slug,
                        onChange: (e) => handleProductChange(e.target.value),
                        className: "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20",
                        children: [
                          ecosystemProducts.map((p) => /* @__PURE__ */ jsx("option", { value: p.slug, children: p.name }, p.slug)),
                          /* @__PURE__ */ jsx("option", { value: "ecossistema", children: "Vários Produtos / Ecossistema" })
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      "label",
                      {
                        htmlFor: "contact_name",
                        className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                        children: "Nome *"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        id: "contact_name",
                        type: "text",
                        required: true,
                        value: data.name,
                        onChange: (e) => setData("name", e.target.value),
                        placeholder: "Ex.: Mateus",
                        className: "mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                      }
                    ),
                    errors.name && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.name })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      "label",
                      {
                        htmlFor: "contact_surname",
                        className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                        children: "Apelido"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        id: "contact_surname",
                        type: "text",
                        value: data.surname,
                        onChange: (e) => setData("surname", e.target.value),
                        placeholder: "Ex.: Domingos",
                        className: "mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                      }
                    ),
                    errors.surname && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.surname })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      "label",
                      {
                        htmlFor: "contact_email",
                        className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                        children: "E-mail Profissional *"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        id: "contact_email",
                        type: "email",
                        required: true,
                        value: data.email,
                        onChange: (e) => setData("email", e.target.value),
                        placeholder: "nome@empresa.co.ao",
                        className: "mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                      }
                    ),
                    errors.email && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.email })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      "label",
                      {
                        htmlFor: "contact_phone",
                        className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                        children: "Telefone / WhatsApp *"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        id: "contact_phone",
                        type: "tel",
                        required: true,
                        value: data.phone,
                        onChange: (e) => setData("phone", e.target.value),
                        placeholder: "+244 923 000 000",
                        className: "mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                      }
                    ),
                    errors.phone && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.phone })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      "label",
                      {
                        htmlFor: "company_name",
                        className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                        children: "Nome da Empresa"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        id: "company_name",
                        type: "text",
                        value: data.company_name,
                        onChange: (e) => setData("company_name", e.target.value),
                        placeholder: "Ex.: Kwanza Distribuição, Lda",
                        className: "mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(
                      "label",
                      {
                        htmlFor: "company_nif",
                        className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                        children: "NIF (Opcional)"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "input",
                      {
                        id: "company_nif",
                        type: "text",
                        value: data.nif,
                        onChange: (e) => setData("nif", e.target.value),
                        placeholder: "Ex.: 5000123456",
                        className: "mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx(
                    "label",
                    {
                      htmlFor: "contact_message",
                      className: "block text-xs font-semibold uppercase tracking-wider text-slate-700",
                      children: "Mensagem / Necessidades da Operação *"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "textarea",
                    {
                      id: "contact_message",
                      rows: 4,
                      required: true,
                      value: data.message,
                      onChange: (e) => setData("message", e.target.value),
                      placeholder: "Indique o sector da sua empresa, número de utilizadores/lojas ou dúvidas específicas (mín. 10 caracteres)...",
                      className: "mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#00a5cf] focus:outline-none focus:ring-2 focus:ring-[#00a5cf]/20"
                    }
                  ),
                  errors.message && /* @__PURE__ */ jsx("p", { className: "mt-1 text-xs text-red-600", children: errors.message })
                ] }),
                /* @__PURE__ */ jsxs("label", { className: "flex cursor-pointer items-center gap-2.5 text-xs text-slate-600", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: Boolean(data.newsletter),
                      onChange: (e) => setData("newsletter", e.target.checked),
                      className: "rounded border-slate-300 text-[#00a5cf] focus:ring-[#00a5cf]"
                    }
                  ),
                  /* @__PURE__ */ jsx("span", { children: "Desejo receber atualizações fiscais sobre a AGT e novidades do ecossistema SIGESC." })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "submit",
                    disabled: processing,
                    className: "inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#00a5cf] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0090b5] disabled:opacity-60",
                    children: [
                      /* @__PURE__ */ jsx(FiSend, { className: "h-4 w-4" }),
                      /* @__PURE__ */ jsx("span", { children: processing ? "A enviar pedido..." : "Enviar pedido à equipa SIGESC" })
                    ]
                  }
                ) })
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  Contacts as default
};
