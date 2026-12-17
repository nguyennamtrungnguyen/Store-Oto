import type { Metadata } from "next";
import { siteConfig, type FaqItem, type OpeningHoursSpec } from "@/data/siteConfig";

export const absoluteUrl = (path = "/"): string =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** true = dùng title nguyên văn, không gắn template */
  absoluteTitle?: boolean;
  image?: { src: string; width: number; height: number; alt: string };
}

/** Tạo metadata riêng cho từng trang: title, description, canonical, Open Graph, Twitter. */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image = siteConfig.ogImage,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = { url: image.src, width: image.width, height: image.height, alt: image.alt };
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.shortName}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.src],
    },
  };
}

/* ------------------------------- JSON-LD (schema.org) ------------------------------- */

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
export type JsonLdObject = { [key: string]: JsonValue };

const BUSINESS_ID = `${siteConfig.url}/#tireshop`;

const toOpeningHours = (specs: readonly OpeningHoursSpec[]): JsonValue[] =>
  specs.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.days.map((d) => `https://schema.org/${d}`),
    opens: s.opens,
    closes: s.closes,
  }));

export function tireShopSchema(): JsonLdObject {
  const sameAs = [siteConfig.links.zalo, siteConfig.links.facebook].filter((l) => l.length > 0);

  const schema: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": "TireShop",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    alternateName: siteConfig.legalName,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    telephone: siteConfig.phone.international,
    image: [absoluteUrl(siteConfig.ogImage.src), absoluteUrl("/images/hero-1280.webp")],
    logo: absoluteUrl("/icon.svg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.ward,
      addressRegion: siteConfig.address.province,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.lat,
      longitude: siteConfig.geo.lng,
    },
    hasMap: siteConfig.links.mapsPlace,
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "Place", name })),
    sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone.international,
      contactType: "customer service",
      availableLanguage: ["vi"],
    },
    makesOffer: [
      "Vá lốp ô tô lưu động",
      "Mua bán, trao đổi mâm ô tô mới và cũ",
      "Mua bán lốp ô tô, lốp xe con mới và cũ",
      "Mua bán ruột ô tô mới và cũ",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };

  if (siteConfig.hours.schema.length > 0) {
    schema.openingHoursSpecification = toOpeningHours(siteConfig.hours.schema);
  }

  return schema;
}

export function faqSchema(faqs: readonly FaqItem[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(crumbs: readonly Crumb[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function serviceSchema(name: string, description: string, path: string): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": BUSINESS_ID },
    areaServed: siteConfig.areaServed.map((n) => ({ "@type": "Place", name: n })),
  };
}
