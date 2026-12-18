import type { Metadata } from "next";
import { homeFaqs, siteConfig } from "@/data/siteConfig";
import { breadcrumbSchema, buildMetadata, videoListSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = buildMetadata({
  title: `Vá Lốp Xe Lưu Động Gần Nhất Đắk Lắk & Buôn Ma Thuột 24/24 | ${siteConfig.shortName}`,
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Trang chủ", path: "/" }])} />
      <JsonLd data={videoListSchema()} />
      <HeroSection />
      <LocationSection />
      <ServicesSection />
      <ServiceAreaSection />
      <ProductsSection />
      <ProcessSection />
      <VideoSection />
      <GallerySection />
      <FaqSection faqs={homeFaqs} title="Hỏi đáp về vá xe lưu động Đắk Lắk, Buôn Ma Thuột & mâm lốp ô tô" />
      <ContactSection showMap={false} />
    </>
  );
}
