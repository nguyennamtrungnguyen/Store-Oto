import type { Metadata } from "next";
import { pages } from "@/data/siteConfig";
import { buildMetadata, videoListSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SubpageTemplate } from "@/components/sections/SubpageTemplate";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { VideoSection } from "@/components/sections/VideoSection";

const page = pages.vaXeDakLak;

export const metadata: Metadata = buildMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
  image: {
    src: `${page.image.base}-${page.image.widths[page.image.widths.length - 1]}.webp`,
    width: page.image.width,
    height: page.image.height,
    alt: page.image.alt,
  },
});

export default function VaXeLuuDongDakLakPage() {
  return (
    <>
      <JsonLd data={videoListSchema()} />
      <SubpageTemplate page={page} />
      <ServiceAreaSection showDetailLink={false} />
      <VideoSection />
    </>
  );
}
