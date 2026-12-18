import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, MapPin, Navigation, Phone, Route } from "lucide-react";
import { dakLakZones } from "@/data/dakLakAreas";
import { siteConfig } from "@/data/siteConfig";
import { buildMetadata, zoneServiceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ZaloIcon } from "@/components/icons/BrandIcons";
import { CopyPhoneButton } from "@/components/contact/CopyPhoneButton";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { FaqSection } from "@/components/sections/FaqSection";
import { MapEmbed } from "@/components/contact/MapEmbed";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return dakLakZones.map((z) => ({ slug: z.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const zone = dakLakZones.find((z) => z.slug === slug);
  if (!zone) return {};

  const path = `/khu-vuc/${zone.slug}/`;
  return buildMetadata({
    title: zone.metaTitle,
    description: zone.metaDescription,
    path,
    keywords: [
      `vá lốp xe lưu động gần nhất ${zone.districts[0]}`,
      ...zone.districts.map((d) => `vá xe lưu động ${d}`),
      ...zone.communesAndWards.slice(0, 10).map((c) => `vá lốp lưu động ${c}`),
      "vá lốp xe lưu động gần nhất Đắk Lắk",
    ],
    image: {
      src: `${zone.image.base}-${zone.image.widths[zone.image.widths.length - 1]}.webp`,
      width: zone.image.width,
      height: zone.image.height,
      alt: zone.image.alt,
    },
  });
}

export default async function KhuVucZonePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const zone = dakLakZones.find((z) => z.slug === slug);
  if (!zone) notFound();

  const path = `/khu-vuc/${zone.slug}/`;
  const otherZones = dakLakZones.filter((z) => z.slug !== zone.slug);

  return (
    <>
      <JsonLd data={zoneServiceSchema(zone)} />

      {/* Phần mở đầu trang khu vực */}
      <section className="relative overflow-hidden border-b border-brand-100 bg-linear-to-b from-brand-50/90 via-white to-white pb-10 pt-5 sm:py-14">
        <div className="container-page relative">
          <Breadcrumbs
            items={[
              { name: "Trang chủ", path: "/" },
              { name: "Khu vực Đắk Lắk", path: "/va-xe-luu-dong-dak-lak/" },
              { name: zone.shortName, path },
            ]}
          />

          <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
            <Reveal direction="left" className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-700">
                <MapPin size={13} aria-hidden="true" />
                <span>{zone.corridorBadge} · Trực 24/24h</span>
              </span>

              <h1 className="mt-3.5 text-[1.75rem] font-black leading-tight tracking-tight text-ink-950 sm:mt-4 sm:text-4xl lg:text-5xl">
                {zone.h1}
              </h1>

              <p className="mt-3.5 text-[15px] leading-relaxed text-ink-600 sm:mt-4 sm:text-lg">{zone.intro}</p>

              <div className="mt-6 space-y-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:space-y-0">
                <a
                  href={siteConfig.links.call}
                  className="btn-shine inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 text-base font-extrabold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-brand-600 active:scale-[0.98] sm:w-auto"
                >
                  <Phone size={20} aria-hidden="true" />
                  <span>Gọi cứu hộ 24/24: {siteConfig.phone.display}</span>
                </a>

                <CopyPhoneButton className="hidden min-h-14 lg:inline-flex" />

                <div className="grid grid-cols-2 gap-2.5 sm:contents">
                  <a
                    href={siteConfig.links.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-zalo/30 bg-white px-4 text-sm font-bold text-zalo shadow-2xs transition hover:border-zalo hover:bg-zalo/6 active:scale-[0.98] sm:min-h-14 sm:px-5 sm:text-base"
                  >
                    <ZaloIcon size={20} className="shrink-0 text-zalo [--zalo-text:#fff]" />
                    <span>Gửi vị trí Zalo</span>
                  </a>

                  <a
                    href={siteConfig.links.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 text-sm font-bold text-ink-800 shadow-2xs transition hover:border-brand-300 hover:bg-brand-50/60 hover:text-brand-700 active:scale-[0.98] sm:min-h-14 sm:px-5 sm:text-base"
                  >
                    <Navigation size={18} className="shrink-0 text-brand-600" aria-hidden="true" />
                    <span>Tới cơ sở</span>
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="min-w-0 lg:col-span-5">
              <figure className="surface overflow-hidden border-brand-200/80 p-2">
                <div className="relative aspect-4/4 w-full overflow-hidden rounded-xl bg-brand-100 sm:aspect-4/3">
                  {zone.image.width < zone.image.height && (
                    <Picture
                      image={zone.image}
                      alt=""
                      sizes="320px"
                      className="pointer-events-none absolute inset-0 size-full scale-115 object-cover opacity-75 blur-xl"
                    />
                  )}
                  <Picture
                    image={zone.image}
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className={`relative size-full ${
                      zone.image.width >= zone.image.height ? "object-cover" : "object-contain drop-shadow-md"
                    }`}
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-2.5 text-xs text-ink-500">
                  <span className="truncate font-medium text-ink-700">Xuất phát: {siteConfig.address.full}</span>
                  <span className="shrink-0 font-bold text-brand-600">24/24h</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Chi tiết các tuyến đường, xã phường & thông tin cứu hộ thực tế */}
      <section className="border-b border-brand-100 bg-white py-11 sm:py-20">
        <div className="container-page grid gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 sm:space-y-8 lg:col-span-8">
            {/* Bảng các tuyến đường & xã phường thuộc khu vực */}
            <Reveal className="surface border-brand-200/80 p-5 sm:p-8">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink-950 sm:text-2xl">
                <Route size={22} className="shrink-0 text-brand-600" aria-hidden="true" />
                <span>Các tuyến đường &amp; xã, phường phục vụ tại {zone.shortName}</span>
              </h2>

              <div className="mt-4">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-600">
                  Tuyến Quốc lộ · Tỉnh lộ · Đường chính
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {zone.roads.map((road) => (
                    <li key={road} className="flex items-start gap-2.5 text-sm font-semibold text-ink-800 sm:text-base">
                      <CircleCheck size={17} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                      <span>{road}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-ink-100 pt-5">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-600">
                  Danh sách các Phường · Thị trấn · Xã hỗ trợ cứu hộ lốp 24/24h
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {zone.communesAndWards.map((place) => (
                    <li
                      key={place}
                      className="rounded-xl border border-brand-200/80 bg-brand-50/70 px-3 py-1.5 text-xs font-bold text-ink-800 sm:text-sm"
                    >
                      {place}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {zone.routeNotes.map((sec, idx) => (
              <Reveal key={sec.heading} delay={idx * 0.05}>
                <article className="surface border-brand-100 p-5 sm:p-8">
                  <h2 className="text-lg font-extrabold text-ink-950 sm:text-2xl">{sec.heading}</h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p} className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
                      {p}
                    </p>
                  ))}
                  <ul className="mt-3.5 space-y-2 sm:mt-4 sm:space-y-2.5">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm font-medium text-ink-800 sm:text-base">
                        <CircleCheck size={17} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}

            <Reveal className="surface border-brand-100 p-5 sm:p-6">
              <h2 className="mb-4 text-lg font-extrabold text-ink-950 sm:text-xl">
                Bản đồ điểm xuất phát cơ sở Anh Bảy (KM 19, QL14, xã Cuôr Đăng)
              </h2>
              <MapEmbed />
            </Reveal>
          </div>

          <aside aria-label="Liên hệ nhanh và các khu vực khác tại Đắk Lắk" className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-4">
            <Reveal direction="right" className="rounded-2xl bg-linear-to-br from-brand-600 via-brand-500 to-sky-600 p-5 text-white shadow-glow sm:p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-100">Trực xuyên đêm 24/24h</p>
              <h2 className="mt-2 text-lg font-extrabold text-white">Sửa từ xe con đến xe tải, container</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-50">
                Gọi điện hoặc gửi vị trí Zalo kèm thông số cỡ lốp để Anh Bảy báo thời gian di chuyển thực tế và chi phí rõ ràng trước khi lên đường.
              </p>
              <div className="mt-4 flex flex-col gap-2.5 sm:mt-5">
                <a
                  href={siteConfig.links.call}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-4 text-base font-extrabold text-brand-600 shadow-md transition hover:-translate-y-0.5 hover:bg-brand-50 active:scale-[0.98]"
                >
                  <Phone size={18} aria-hidden="true" />
                  <span className="tabular-nums">{siteConfig.phone.display}</span>
                </a>
                <a
                  href={siteConfig.links.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/15 px-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/25 active:scale-[0.98]"
                >
                  <ZaloIcon size={18} className="text-white [--zalo-text:#2563eb]" />
                  <span>Gửi vị trí Zalo</span>
                </a>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="surface border-brand-100 p-5 sm:p-6">
              <h2 className="text-base font-extrabold text-ink-950">Các khu vực khác tại Đắk Lắk</h2>
              <ul className="mt-2.5 divide-y divide-ink-100 sm:mt-3">
                {otherZones.map((z) => (
                  <li key={z.slug}>
                    <Link
                      href={`/khu-vuc/${z.slug}/`}
                      className="flex min-h-12 items-center justify-between gap-2 text-sm font-bold text-ink-700 transition hover:text-brand-600"
                    >
                      <span>{z.shortName}</span>
                      <ArrowRight size={16} className="shrink-0 text-brand-500" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/va-xe-luu-dong-dak-lak/"
                    className="flex min-h-12 items-center justify-between gap-2 text-sm font-bold text-brand-600 transition hover:text-brand-700"
                  >
                    <span>Tra cứu toàn bộ 15 huyện thị</span>
                    <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </Reveal>
          </aside>
        </div>
      </section>

      <FaqSection faqs={zone.faqs} title={`Hỏi đáp cứu hộ lốp tại ${zone.shortName}`} />
    </>
  );
}
