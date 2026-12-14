import { jsx } from "react/jsx-runtime";
import { P as ProductShowcasePage } from "./ProductShowcasePage-CmSnta-Q.js";
import { f as features, l as SIGESC_ADMIN_URL, b as SIGESC_GETTING_STARTED_URL } from "./Header-CKjbPjGH.js";
import "react";
import "@inertiajs/react";
import "./stateForm-Bu3iJ9Yg.js";
import "./SeoHead-CIggeg4_.js";
import "react-helmet";
import "react-icons/fi";
import "react-icons/fa";
import "axios";
import "react-icons/ai";
import "react-icons/bi";
import "react-icons/bs";
import "framer-motion";
import "./index-DJUNAe3r.js";
import "react-toastify";
import "react-icons/fa6";
import "react-icons/ri";
function SigescModuleShowcasePage({
  auth,
  seo,
  moduleName,
  module,
  siblingModules
}) {
  const fallbackFeature = features.find(
    (f) => f.name.toLowerCase() === (moduleName || "").toLowerCase() || f.slug === (moduleName || "").toLowerCase()
  ) || features[0];
  const resolvedProduct = module || {
    slug: fallbackFeature.slug,
    name: fallbackFeature.name,
    short_name: fallbackFeature.name,
    sector: fallbackFeature.category,
    badge: fallbackFeature.badge,
    kicker: `Módulo SIGESC Comercial · ${fallbackFeature.category}`,
    tagline: fallbackFeature.desc,
    headline: `${fallbackFeature.name} integrado ao SIGESC Comercial`,
    lead: fallbackFeature.desc,
    description: fallbackFeature.desc,
    product_url: SIGESC_ADMIN_URL,
    browser_host: "admin.sisgesc.net",
    primary_cta: {
      label: "Experimentar no SIGESC Comercial",
      href: SIGESC_GETTING_STARTED_URL,
      external: true
    },
    secondary_cta: {
      label: "Ver todos os 21 módulos",
      href: "/solutions",
      external: false
    },
    highlights: fallbackFeature.highlights,
    screenshots: [
      {
        key: fallbackFeature.slug,
        src: fallbackFeature.image,
        title: fallbackFeature.name,
        alt: fallbackFeature.name,
        summary: fallbackFeature.desc
      }
    ],
    hero_image: fallbackFeature.image,
    capabilities: [],
    integrations: [
      "Integrado nativamente ao ERP SIGESC Comercial (AGT FE/323/AGT/2026)"
    ]
  };
  const resolvedSiblings = siblingModules && siblingModules.length > 0 ? siblingModules.map((item) => ({
    ...item,
    href: item.href || `/modules/${item.slug}`
  })) : features.filter((f) => f.slug !== resolvedProduct.slug).slice(0, 4).map((f) => ({
    key: f.slug,
    slug: f.slug,
    name: f.name,
    sector: f.category,
    tagline: f.desc,
    description: f.desc,
    href: f.href,
    image: f.image,
    badge: f.badge
  }));
  return /* @__PURE__ */ jsx(
    ProductShowcasePage,
    {
      auth,
      seo,
      product: resolvedProduct,
      siblingProducts: resolvedSiblings,
      catalogContext: {
        breadcrumbLabel: "Soluções & Módulos",
        breadcrumbHref: "/solutions",
        siblingKicker: "Módulos integrados",
        siblingHeading: "Explore outros módulos do SIGESC Comercial",
        siblingAllLabel: "Ver todos os 21 módulos",
        siblingAllHref: "/solutions"
      }
    }
  );
}
export {
  SigescModuleShowcasePage as default
};
