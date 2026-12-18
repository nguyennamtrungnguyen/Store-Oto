import type { Metadata } from "next";
import { pages } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";
import { SubpageTemplate } from "@/components/sections/SubpageTemplate";
import { VideoSection } from "@/components/sections/VideoSection";

const page = pages.vaLop;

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

export default function VaLopLuuDongPage() {
  return (
    <>
      <SubpageTemplate page={page} />
      <VideoSection />
    </>
  );
}
