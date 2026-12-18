import Link from "next/link";
import { ArrowRight, MapPin, Phone, Route } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/ui/Reveal";

interface ServiceAreaSectionProps {
  /** Ẩn nút xem trang chi tiết khi đang đứng ngay tại trang /va-xe-luu-dong-dak-lak/ */
  showDetailLink?: boolean;
}

/**
 * Khối phủ địa bàn SEO địa phương: Vá xe - vá lốp lưu động Đắk Lắk, Buôn Ma Thuột & các huyện xã lân cận.
 */
export function ServiceAreaSection({ showDetailLink = true }: ServiceAreaSectionProps) {
  return (
    <section
      id="khu-vuc"
      aria-labelledby="tieu-de-khu-vuc"
      className="border-b border-brand-100 bg-white py-12 sm:py-20"
    >
      <div className="container-page">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
              <Route size={14} aria-hidden="true" />
              <span>Địa bàn phục vụ tại Đắk Lắk</span>
            </p>
            <h2 id="tieu-de-khu-vuc" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
              Vá xe, vá lốp ô tô lưu động{" "}
              <span className="text-brand-600">Đắk Lắk, Buôn Ma Thuột &amp; huyện xã lân cận</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
              Xuất phát từ KM 19 Quốc lộ 14 (xã Cuôr Đăng), xe đồ nghề Anh Bảy nhận cứu hộ lốp dọc trục đường Hồ Chí Minh – QL14, TP. Buôn Ma Thuột (Buôn Mê Thuột), Cư M&apos;gar, Thị xã Buôn Hồ, Krông Búk và các xã lân cận.
            </p>
          </Reveal>

          {showDetailLink && (
            <Link
              href="/va-xe-luu-dong-dak-lak/"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-200 bg-brand-50/80 px-4 text-sm font-extrabold text-brand-700 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white active:scale-95"
            >
              <span>Xem chi tiết các tuyến phục vụ</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        <ul className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.serviceAreas.map((area, idx) => (
            <Reveal key={area.title} as="li" delay={idx * 0.06} className="flex">
              <article className="surface flex w-full flex-col justify-between border-brand-100 p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card-hover">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-extrabold text-brand-700 ring-1 ring-brand-200/80">
                    <MapPin size={12} className="text-brand-600" aria-hidden="true" />
                    {area.badge}
                  </span>

                  <h3 className="mt-3 text-lg font-extrabold text-ink-950">{area.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-600 sm:text-sm">{area.summary}</p>
                </div>

                <ul aria-label={`Các địa điểm thuộc ${area.title}`} className="mt-4 flex flex-wrap gap-1.5 border-t border-ink-100 pt-3.5">
                  {area.places.map((place) => (
                    <li
                      key={place}
                      className="rounded-lg bg-brand-50/70 px-2.5 py-1 text-xs font-semibold text-brand-700"
                    >
                      {place}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50/60 p-4 sm:mt-8 sm:flex-row sm:items-center sm:p-5">
          <p className="text-xs leading-relaxed text-ink-700 sm:text-sm">
            <strong className="font-extrabold text-ink-950">Lưu ý thực tế:</strong> Thời gian di chuyển phụ thuộc vị trí xe bạn dừng ở Buôn Ma Thuột hay các huyện xã. Gọi trước để Anh Bảy kiểm tra khoảng cách và báo rõ chi phí ngay từ đầu.
          </p>
          <a
            href={siteConfig.links.call}
            className="btn-shine inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-extrabold text-white shadow-glow transition hover:bg-brand-600 active:scale-95 sm:w-auto"
          >
            <Phone size={16} aria-hidden="true" />
            <span>Gọi báo vị trí: {siteConfig.phone.display}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
