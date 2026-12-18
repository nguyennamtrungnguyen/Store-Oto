import type { Metadata } from "next";
import { siteConfig, videos, type FaqItem, type OpeningHoursSpec } from "@/data/siteConfig";

export const absoluteUrl = (path = "/"): string =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** true = dùng title nguyên văn, không gắn template */
  absoluteTitle?: boolean;
  image?: { src: string; width: number; height: number; alt: string };
}

/** Tạo metadata riêng cho từng trang: title, description, keywords, canonical, Open Graph, Twitter, Geo tags. */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle = false,
  image = siteConfig.ogImage,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = { url: image.src, width: image.width, height: image.height, alt: image.alt };
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.shortName}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ?? [...siteConfig.seoKeywords],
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
    other: {
      "geo.region": "VN-33",
      "geo.placename": "Cuôr Đăng, Buôn Ma Thuột, Đắk Lắk",
      "geo.position": `${siteConfig.geo.lat};${siteConfig.geo.lng}`,
      ICBM: `${siteConfig.geo.lat}, ${siteConfig.geo.lng}`,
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

const buildAreaServedSchema = (): JsonValue[] => [
  {
    "@type": "AdministrativeArea",
    name: "Đắk Lắk",
    alternateName: ["Tỉnh Đắk Lắk", "Đăk Lăk", "Dak Lak"],
  },
  {
    "@type": "City",
    name: "Buôn Ma Thuột",
    alternateName: ["Buôn Mê Thuột", "TP. Buôn Ma Thuột", "BMT"],
    containedInPlace: { "@type": "AdministrativeArea", name: "Đắk Lắk" },
  },
  ...siteConfig.serviceAreas.map((area) => ({
    "@type": "Place",
    name: area.title,
    description: area.places.join(", "),
    containedInPlace: { "@type": "AdministrativeArea", name: "Đắk Lắk" },
  })),
];

export function tireShopSchema(): JsonLdObject {
  const sameAs = [siteConfig.links.zalo, siteConfig.links.mapsPlace, siteConfig.links.facebook].filter(
    (l) => l.length > 0,
  );

  const schema: JsonLdObject = {
    "@context": "https://schema.org",
    "@type": ["TireShop", "AutoRepair"],
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    alternateName: [
      siteConfig.legalName,
      "Vá Xe Lưu Động Anh Bảy Đắk Lắk",
      "Vá Lốp Ô Tô Lưu Động Anh Bảy Buôn Ma Thuột",
      "Cơ Sở Mâm Lốp Anh Bảy",
    ],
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
    areaServed: buildAreaServedSchema(),
    sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone.international,
      contactType: "emergency roadside assistance",
      areaServed: "VN-33",
      availableLanguage: ["vi"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dịch vụ vá xe lưu động & mâm lốp ô tô Đắk Lắk",
      itemListElement: [
        "Vá xe ô tô lưu động, vá lốp – vá vỏ xe con, xe tải, xe container lưu động Đắk Lắk & Buôn Ma Thuột",
        "Cứu hộ lốp ô tô, xe tải nặng, đầu kéo container trên Quốc lộ 14, thay lốp tận nơi",
        "Mua bán, trao đổi mâm ô tô mới và cũ từ xe nhỏ đến xe tải, container tại Đắk Lắk",
        "Mua bán lốp ô tô mới và cũ: xe con, bán tải, xe khách, xe tải nặng, xe ben, container",
        "Mua bán, thay ruột (săm) ô tô mới và cũ đủ kích cỡ",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };

  if (siteConfig.hours.schema.length > 0) {
    schema.openingHoursSpecification = toOpeningHours(siteConfig.hours.schema);
  }

  return schema;
}

export function videoListSchema(): JsonLdObject[] {
  return videos.map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    thumbnailUrl: [absoluteUrl(v.poster)],
    contentUrl: absoluteUrl(v.src),
    uploadDate: "2026-12-18T08:00:00+07:00",
    inLanguage: "vi",
    publisher: { "@id": BUSINESS_ID },
  }));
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
    serviceType: "Vá xe ô tô lưu động & cứu hộ lốp Đắk Lắk",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": BUSINESS_ID },
    areaServed: buildAreaServedSchema(),
  };
}
