import type { Metadata } from "next";
import { homeFaqs, siteConfig } from "@/data/siteConfig";
import { breadcrumbSchema, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.name} – Vá lốp lưu động QL14, mâm lốp mới & cũ`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Trang chủ", path: "/" }])} />
      <HeroSection />
      <LocationSection />
      <ServicesSection />
      <ProductsSection />
      <ProcessSection />
      <VideoSection />
      <GallerySection />
      <FaqSection faqs={homeFaqs} title="Hỏi đáp về vá lốp lưu động & mâm lốp ô tô" />
      <ContactSection showMap={false} />
    </>
  );
}
