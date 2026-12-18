import { CircleCheck, MapPin, Navigation, Phone } from "lucide-react";
import { hero, images, siteConfig } from "@/data/siteConfig";
import { ZaloIcon } from "@/components/icons/BrandIcons";
import { CopyPhoneButton } from "@/components/contact/CopyPhoneButton";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-50">
        {/* BACKGROUND CHÍNH CỦA TIỆM: Ảnh toàn cảnh ngang Cơ Sở Mâm Lốp Anh Bảy (hero-1280.webp) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
          <Picture
            image={images.hero}
            alt=""
            priority
            sizes="100vw"
            className="size-full object-cover object-[72%_38%] sm:object-[68%_36%]"
          />
          {/* Lớp chuyển nhẹ để hòa vào nền trắng của trang mà vẫn giữ màu trời xanh & mặt tiền tiệm rõ nét */}
          <div className="absolute inset-0 bg-linear-to-b from-ink-950/15 via-white/10 to-white/55 lg:bg-linear-to-r lg:from-white/55 lg:via-white/20 lg:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-white/70 to-transparent" />
        </div>

        <div className="container-page relative grid items-center gap-6 pb-10 pt-6 sm:gap-9 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-18">
          <Reveal direction="left" className="lg:col-span-7">
            <div className="rounded-3xl border border-white/90 bg-white/88 p-5 shadow-[0_20px_50px_-12px_rgb(15_23_42/0.2)] backdrop-blur-md sm:p-8">
              <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-700 sm:text-xs">
                <span className="relative flex size-2.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-brand-600" />
                </span>
                <span className="truncate">{hero.eyebrow}</span>
              </p>

              <h1 className="mt-4 text-[1.95rem] font-black leading-[1.14] tracking-tight text-ink-950 sm:mt-5 sm:text-5xl lg:text-[3.35rem]">
                {hero.title}{" "}
                <span className="block text-gradient-brand sm:inline">{hero.highlight}</span>
              </h1>

              <p className="mt-3.5 max-w-2xl text-[15px] font-medium leading-relaxed text-ink-700 sm:mt-4 sm:text-lg">
                {hero.subtitle}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-ink-900 sm:mt-5 sm:gap-2.5 sm:text-sm">
                {hero.points.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200/90 bg-brand-50/80 px-3 py-1.5"
                  >
                    <CircleCheck size={15} className="shrink-0 text-brand-600 sm:size-4" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Cụm nút hành động chính */}
              <div className="mt-6 space-y-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:space-y-0">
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
                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-zalo/35 bg-white px-4 text-sm font-bold text-zalo shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-zalo hover:bg-zalo/6 active:scale-[0.98] sm:min-h-14 sm:px-5 sm:text-base"
                  >
                    <ZaloIcon size={21} className="shrink-0 text-zalo [--zalo-text:#fff]" />
                    <span>Nhắn Zalo</span>
                  </a>

                  <a
                    href={siteConfig.links.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 text-sm font-bold text-ink-900 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50/70 hover:text-brand-700 active:scale-[0.98] sm:min-h-14 sm:px-5 sm:text-base"
                  >
                    <Navigation size={18} className="shrink-0 text-brand-600" aria-hidden="true" />
                    <span>Chỉ đường</span>
                  </a>
                </div>
              </div>

              <a
                href="#dia-chi"
                className="mt-4 inline-flex min-h-12 items-center gap-2 text-xs font-medium text-ink-700 transition hover:text-brand-600 sm:text-sm"
              >
                <MapPin size={16} className="shrink-0 text-brand-600" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-ink-950">Địa chỉ:</strong> {siteConfig.address.full}
                </span>
              </a>
            </div>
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
