import { CircleCheck, MapPin, Navigation, Phone } from "lucide-react";
import { hero, siteConfig } from "@/data/siteConfig";
import { ZaloIcon } from "@/components/icons/BrandIcons";
import { CopyPhoneButton } from "@/components/contact/CopyPhoneButton";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  return (
    <>
      <section className="relative overflow-hidden bg-linear-to-b from-brand-50/90 via-white to-white">
        {/* Ánh sáng xanh trang trí showroom sáng */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand-200/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 size-80 rounded-full bg-sky-200/40 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-7 pb-10 pt-6 sm:gap-10 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-18">
          <Reveal direction="left" className="lg:col-span-7">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-200 bg-white/90 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-700 shadow-2xs sm:text-xs">
              <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-brand-600" />
              </span>
              <span className="truncate">{hero.eyebrow}</span>
            </p>

            <h1 className="mt-4 text-[2rem] font-black leading-[1.14] tracking-tight text-ink-950 sm:mt-5 sm:text-5xl lg:text-6xl">
              {hero.title}{" "}
              <span className="block text-gradient-brand sm:inline">{hero.highlight}</span>
            </h1>

            <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-ink-600 sm:mt-5 sm:text-lg">
              {hero.subtitle}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-ink-800 sm:mt-6 sm:gap-2.5 sm:text-sm">
              {hero.points.map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200/80 bg-brand-50/70 px-3 py-1.5"
                >
                  <CircleCheck size={15} className="shrink-0 text-brand-600 sm:size-4" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Cụm nút hành động chính */}
            <div className="mt-6 space-y-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:space-y-0">
              <a
                href={siteConfig.links.call}
                className="btn-shine inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 text-base font-extrabold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-brand-600 active:scale-[0.98] sm:w-auto sm:text-lg"
              >
                <Phone size={20} aria-hidden="true" />
                <span>Gọi ngay</span>
                <span className="tabular-nums">{siteConfig.phone.display}</span>
              </a>

              <CopyPhoneButton className="hidden min-h-14 lg:inline-flex" />

              <div className="grid grid-cols-2 gap-2.5 sm:contents">
                <a
                  href={siteConfig.links.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-zalo/30 bg-white px-4 text-sm font-bold text-zalo shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-zalo hover:bg-zalo/6 active:scale-[0.98] sm:min-h-14 sm:px-5 sm:text-base"
                >
                  <ZaloIcon size={21} className="shrink-0 text-zalo [--zalo-text:#fff]" />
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

            <a
              href="#dia-chi"
              className="mt-4 inline-flex min-h-12 items-center gap-2 text-xs text-ink-600 transition hover:text-brand-600 sm:mt-5 sm:text-sm"
            >
              <MapPin size={16} className="shrink-0 text-brand-600" aria-hidden="true" />
              <span>
                <strong className="font-bold text-ink-950">Địa chỉ:</strong> {siteConfig.address.full}
              </span>
            </a>
          </Reveal>

          <Reveal direction="right" delay={0.08} className="lg:col-span-5">
            <HeroSlider />
          </Reveal>
        </div>
      </section>

      <MarqueeStrip />
    </>
  );
}
