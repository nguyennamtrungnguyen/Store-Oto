import type { Metadata } from "next";
import { pages } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactSection } from "@/components/sections/ContactSection";

const page = pages.lienHe;

export const metadata: Metadata = buildMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: page.path,
});

export default function LienHePage() {
  return (
    <>
      <section className="border-b border-brand-100 bg-linear-to-b from-brand-50/90 via-white to-white pb-8 pt-5 sm:py-14">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { name: "Trang chủ", path: "/" },
              { name: page.breadcrumb, path: page.path },
            ]}
          />
          <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-700">
            {page.eyebrow}
          </span>
          <h1 className="mt-3.5 text-[1.75rem] font-black tracking-tight text-ink-950 sm:mt-4 sm:text-4xl lg:text-5xl">
            {page.h1}
          </h1>
          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-ink-600 sm:mt-4 sm:text-lg">{page.intro}</p>
        </div>
      </section>

      <ContactSection showHeading={false} />
    </>
  );
}
