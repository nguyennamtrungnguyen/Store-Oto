import { Compass, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Khối Địa chỉ & Bản đồ Google Maps trên nền trắng - xanh dương sáng sủa.
 */
export function LocationSection() {
  return (
    <section
      id="dia-chi"
      aria-labelledby="tieu-de-dia-chi"
      className="border-b border-brand-100 bg-white py-12 sm:py-20"
    >
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
            Địa chỉ cơ sở · Quốc lộ 14
          </p>
          <h2 id="tieu-de-dia-chi" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
            Bản đồ vị trí tiệm <span className="text-brand-600">Mâm Lốp Ô Tô Anh Bảy</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
            Tiệm nằm ngay mặt tiền Quốc lộ 14 (KM 19, xã Cuôr Đăng, Đắk Lắk) – thuận tiện ghé kiểm tra, thay mâm lốp hoặc gọi Anh Bảy xuất phát đi vá lốp lưu động.
          </p>
        </Reveal>

        {/* Thanh địa chỉ tóm tắt hiện ngay phía trên bản đồ trên điện thoại */}
        <div className="surface mt-5 flex items-center justify-between gap-3 border-brand-200/80 bg-brand-50/50 p-3.5 lg:hidden">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-2xs">
              <MapPin size={19} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold text-ink-950">{siteConfig.address.full}</p>
              <p className="truncate text-xs text-ink-500">{siteConfig.address.plusCode}</p>
            </div>
          </div>
          <a
            href={siteConfig.links.directions}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex min-h-12 shrink-0 items-center gap-1.5 rounded-xl bg-brand-500 px-3.5 text-xs font-extrabold text-white shadow-glow active:scale-95"
          >
            <Navigation size={15} aria-hidden="true" />
            <span>Chỉ đường</span>
          </a>
        </div>

        <div className="mt-4 grid items-center gap-5 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          <Reveal direction="left" className="min-w-0 lg:col-span-8">
            <MapEmbed />
          </Reveal>

          <Reveal direction="right" delay={0.08} className="surface flex min-w-0 flex-col justify-between gap-5 border-brand-100 p-5 sm:p-7 lg:col-span-4">
            <div className="hidden space-y-4 lg:block">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-glow">
                  <MapPin size={22} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-brand-600">Địa chỉ tiệm</p>
                  <p className="mt-1 text-lg font-extrabold leading-snug text-ink-950">{siteConfig.address.full}</p>
                  <p className="mt-1 text-xs text-ink-500">Trên Google Maps: {siteConfig.address.googleMapsLabel}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-ink-100 pt-4">
                <Compass size={19} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-bold text-ink-950">Tọa độ &amp; Mã Plus Code</p>
                  <p className="mt-0.5 tabular-nums text-ink-600">
                    {siteConfig.geo.lat}, {siteConfig.geo.lng}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-500">{siteConfig.address.plusCode}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:flex lg:flex-col lg:gap-3 lg:border-t lg:border-ink-100 lg:pt-5">
              <a
                href={siteConfig.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-extrabold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-brand-600 active:scale-[0.98] sm:col-span-2 sm:text-base"
              >
                <Navigation size={18} aria-hidden="true" />
                <span>Mở chỉ đường tới cơ sở</span>
              </a>

              <a
                href={siteConfig.links.mapsPlace}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-brand-200 bg-brand-50/60 px-4 text-sm font-bold text-brand-700 transition hover:border-brand-400 hover:bg-brand-100/70 active:scale-[0.98]"
              >
                <span>Xem trên Google Maps</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>

              <a
                href={siteConfig.links.call}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 text-sm font-bold text-ink-800 transition hover:border-brand-300 hover:text-brand-600 active:scale-[0.98]"
              >
                <Phone size={16} className="shrink-0 text-brand-600" aria-hidden="true" />
                <span>Hỏi đường: {siteConfig.phone.display}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
