import type { Metadata } from "next";
import Link from "next/link";
import { House, Phone } from "lucide-react";
import { navItems, siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Không tìm thấy trang (404)",
  description: "Trang bạn mở không tồn tại. Về trang chủ hoặc gọi Anh Bảy 0914 146 300 khi cần vá lốp lưu động.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-linear-to-b from-brand-50/80 via-white to-white py-16 sm:py-24">
      <div className="container-page">
        <div className="surface mx-auto max-w-2xl border-brand-200/80 p-8 text-center sm:p-12">
          <p className="inline-flex rounded-full bg-brand-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-600 ring-1 ring-brand-200">
            Lỗi 404
          </p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-ink-950 sm:text-4xl">Không tìm thấy trang này</h1>
          <p className="mt-4 text-base leading-relaxed text-ink-600">
            Đường dẫn có thể đã đổi hoặc gõ chưa đúng. Nếu bạn đang cần vá lốp lưu động hoặc hỏi mâm lốp ô tô, hãy gọi trực tiếp cho Anh Bảy.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.links.call}
              className="btn-shine inline-flex min-h-14 items-center justify-center gap-2.5 rounded-xl bg-brand-500 px-6 text-base font-extrabold text-white shadow-glow transition hover:bg-brand-600"
            >
              <Phone size={20} aria-hidden="true" />
              <span>Gọi {siteConfig.phone.display}</span>
            </a>

            <Link
              href="/"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-brand-200 bg-brand-50/70 px-6 text-base font-bold text-brand-700 transition hover:border-brand-400 hover:bg-brand-100"
            >
              <House size={19} aria-hidden="true" />
              <span>Về trang chủ</span>
            </Link>
          </div>

          <nav aria-label="Các trang chính" className="mt-8 border-t border-ink-100 pt-6">
            <ul className="flex flex-wrap items-center justify-center gap-2">
              {navItems.slice(1).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-12 items-center rounded-xl px-3.5 text-sm font-bold text-ink-600 transition hover:bg-brand-50 hover:text-brand-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
