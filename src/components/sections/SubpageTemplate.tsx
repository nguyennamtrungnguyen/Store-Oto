import Link from "next/link";
import { ArrowRight, CircleCheck, Navigation, Phone } from "lucide-react";
import { services, siteConfig, type Condition, type PageContent } from "@/data/siteConfig";
import { serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Picture } from "@/components/ui/Picture";
import { ConditionBadge } from "@/components/ui/ConditionBadge";
import { CopyPhoneButton } from "@/components/contact/CopyPhoneButton";
import { ZaloIcon } from "@/components/icons/BrandIcons";
import { FaqSection } from "@/components/sections/FaqSection";
import { Reveal } from "@/components/ui/Reveal";

interface SubpageTemplateProps {
  page: PageContent;
  /** Hiển thị nhãn Mới / Cũ nếu là trang sản phẩm */
  conditions?: readonly Condition[];
}

export function SubpageTemplate({ page, conditions }: SubpageTemplateProps) {
  const otherServices = services.filter((s) => s.href !== page.path);

  return (
    <>
      <JsonLd data={serviceSchema(page.h1, page.metaDescription, page.path)} />

      <section className="relative overflow-hidden border-b border-brand-100 bg-linear-to-b from-brand-50/90 via-white to-white pb-10 pt-5 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-brand-200/40 blur-3xl"
        />

        <div className="container-page relative">
          <Breadcrumbs
            items={[
              { name: "Trang chủ", path: "/" },
              { name: page.breadcrumb, path: page.path },
            ]}
          />

          <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
            <Reveal direction="left" className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-700">
                  {page.eyebrow}
                </span>
                {conditions?.map((cond) => (
                  <ConditionBadge key={cond} condition={cond} />
                ))}
              </div>

              <h1 className="mt-3.5 text-[1.75rem] font-black leading-tight tracking-tight text-ink-950 sm:mt-4 sm:text-4xl lg:text-5xl">
                {page.h1}
              </h1>

              <p className="mt-3.5 text-[15px] leading-relaxed text-ink-600 sm:mt-4 sm:text-lg">{page.intro}</p>

              <div className="mt-6 space-y-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:space-y-0">
                <a
                  href={siteConfig.links.call}
                  className="btn-shine inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 text-base font-extrabold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-brand-600 active:scale-[0.98] sm:w-auto"
                >
                  <Phone size={20} aria-hidden="true" />
                  <span>Gọi {siteConfig.phone.display}</span>
                </a>

                <CopyPhoneButton className="hidden min-h-14 lg:inline-flex" />

                <div className="grid grid-cols-2 gap-2.5 sm:contents">
                  <a
                    href={siteConfig.links.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-zalo/30 bg-white px-4 text-sm font-bold text-zalo shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-zalo hover:bg-zalo/6 active:scale-[0.98] sm:min-h-14 sm:px-5 sm:text-base"
                  >
                    <ZaloIcon size={20} className="shrink-0 text-zalo [--zalo-text:#fff]" />
                    <span>Nhắn Zalo</span>
                  </a>

                  <a
                    href={siteConfig.links.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 text-sm font-bold text-ink-800 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50/60 hover:text-brand-700 active:scale-[0.98] sm:min-h-14 sm:px-5 sm:text-base"
                  >
                    <Navigation size={18} className="shrink-0 text-brand-600" aria-hidden="true" />
                    <span>Chỉ đường</span>
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="min-w-0 lg:col-span-5">
              <figure className="surface overflow-hidden border-brand-200/80 p-2">
                <div className="relative aspect-4/4 w-full overflow-hidden rounded-xl bg-brand-100 sm:aspect-4/3">
                  <Picture
                    image={page.image}
                    alt=""
                    sizes="320px"
                    className="pointer-events-none absolute inset-0 size-full scale-115 object-cover opacity-75 blur-xl"
                  />
                  <Picture
                    image={page.image}
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="relative size-full object-contain drop-shadow-md"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-2 pb-1 pt-2.5 text-xs text-ink-500">
                  <span className="truncate font-medium text-ink-700">{siteConfig.address.full}</span>
                  <span className="shrink-0 font-semibold text-brand-600">Ảnh thực tế</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {page.sections.length > 0 && (
        <section className="border-b border-brand-100 bg-white py-11 sm:py-20">
          <div className="container-page grid gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 sm:space-y-8 lg:col-span-8">
              {page.sections.map((sec, idx) => (
                <Reveal key={sec.heading} delay={idx * 0.05}>
                  <article className="surface border-brand-100 p-5 sm:p-8">
                    <h2 className="text-lg font-extrabold text-ink-950 sm:text-2xl">{sec.heading}</h2>
                    {sec.paragraphs.map((p) => (
                      <p key={p} className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
                        {p}
                      </p>
                    ))}
                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="mt-3.5 space-y-2 sm:mt-4 sm:space-y-2.5">
                        {sec.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm font-medium text-ink-800 sm:text-base">
                            <CircleCheck size={17} className="mt-0.5 shrink-0 text-brand-600 sm:size-[18px]" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>

            <aside aria-label="Liên hệ nhanh và dịch vụ khác" className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-4">
              <Reveal direction="right" className="rounded-2xl bg-linear-to-br from-brand-600 via-brand-500 to-sky-600 p-5 text-white shadow-glow sm:p-6">
                <p className="text-xs font-extrabold uppercase tracking-wider text-brand-100">Báo giá trước khi làm</p>
                <h2 className="mt-2 text-lg font-extrabold text-white">Gọi hoặc gửi ảnh qua Zalo</h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-50">
                  Chụp thông số in trên hông lốp/mâm hoặc vết thủng rồi gửi Zalo để Anh Bảy kiểm tra và báo chi phí cụ thể.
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
                    <span>Gửi ảnh qua Zalo</span>
                  </a>
                </div>
              </Reveal>

              <Reveal direction="right" delay={0.08} className="surface border-brand-100 p-5 sm:p-6">
                <h2 className="text-base font-extrabold text-ink-950">Dịch vụ &amp; sản phẩm khác</h2>
                <ul className="mt-2.5 divide-y divide-ink-100 sm:mt-3">
                  {otherServices.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="flex min-h-12 items-center justify-between gap-2 text-sm font-bold text-ink-700 transition hover:text-brand-600"
                      >
                        <span>{s.title}</span>
                        <ArrowRight size={16} className="text-brand-500" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                  {page.path !== "/va-xe-luu-dong-dak-lak/" && (
                    <li>
                      <Link
                        href="/va-xe-luu-dong-dak-lak/"
                        className="flex min-h-12 items-center justify-between gap-2 text-sm font-bold text-ink-700 transition hover:text-brand-600"
                      >
                        <span>Khu vực vá xe Đắk Lắk &amp; BMT</span>
                        <ArrowRight size={16} className="text-brand-500" aria-hidden="true" />
                      </Link>
                    </li>
                  )}
                  <li>
                    <Link
                      href="/lien-he/"
                      className="flex min-h-12 items-center justify-between gap-2 text-sm font-bold text-ink-700 transition hover:text-brand-600"
                    >
                      <span>Bản đồ &amp; chỉ đường tới tiệm</span>
                      <ArrowRight size={16} className="text-brand-500" aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </Reveal>
            </aside>
          </div>
        </section>
      )}

      <FaqSection faqs={page.faqs} title={`Hỏi đáp về ${page.breadcrumb.toLowerCase()}`} />
    </>
  );
}
