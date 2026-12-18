import Link from "next/link";
import { ArrowRight, Route } from "lucide-react";
import { NearMeFinder } from "@/components/sections/NearMeFinder";
import { Reveal } from "@/components/ui/Reveal";

interface ServiceAreaSectionProps {
  /** Ẩn nút xem trang tổng hợp khi đang đứng ngay tại trang /va-xe-luu-dong-dak-lak/ */
  showDetailLink?: boolean;
}

/**
 * Khối SEO địa phương chủ lực: "Vá lốp xe lưu động gần nhất" phủ kín 15 huyện/thị/thành phố,
 * toàn bộ Quốc lộ (QL14, QL26, QL27, QL29) và các xã phường tại tỉnh Đắk Lắk.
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
              <span>Cứu hộ lốp 24/24h toàn tỉnh Đắk Lắk</span>
            </p>
            <h2 id="tieu-de-khu-vuc" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
              Tìm <span className="text-brand-600">vá lốp xe lưu động gần nhất</span> tại mọi xã, phường, tuyến đường Đắk Lắk
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
              Dù xe con, bán tải, xe khách hay xe tải nặng, đầu kéo container gặp sự cố ở bất kỳ xã phường, quốc lộ hay đường liên huyện nào thuộc 15 huyện/thị/thành phố của Đắk Lắk – bấm định vị GPS hoặc tra cứu khu vực bên dưới để kết nối ngay với Anh Bảy (trực 24/24h).
            </p>
          </Reveal>

          {showDetailLink && (
            <Link
              href="/va-xe-luu-dong-dak-lak/"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-200 bg-brand-50/80 px-4 text-sm font-extrabold text-brand-700 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white active:scale-95"
            >
              <span> Bản đồ 15 huyện thị Đắk Lắk</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>

        <NearMeFinder />
      </div>
    </section>
  );
}
