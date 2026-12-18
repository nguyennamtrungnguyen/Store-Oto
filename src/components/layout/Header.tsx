"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ChevronRight, MapPin, Menu, Navigation, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, siteConfig } from "@/data/siteConfig";
import { LogoMark, ZaloIcon } from "@/components/icons/BrandIcons";
import { CopyPhoneButton } from "@/components/contact/CopyPhoneButton";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Dải chữ chạy tự động nằm ngay phía trên thanh Header */}
        <MarqueeStrip />

        <div className="relative">
          {/* Tách lớp kính mờ sáng riêng để không bẫy position:fixed trên di động */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 border-b transition-all duration-200 ${
              scrolled || open
                ? "border-ink-200/90 bg-white/94 shadow-[0_4px_20px_-4px_rgb(15_23_42/0.06)] backdrop-blur-xl"
                : "border-ink-200/60 bg-white/85 backdrop-blur-md"
            }`}
          />

        <a
          href="#noi-dung"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
        >
          Bỏ qua, tới nội dung chính
        </a>

        <div className="container-page relative flex h-16 items-center justify-between gap-2 lg:h-20">
          <Link href="/" className="flex min-h-12 min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
            <LogoMark size={36} className="shrink-0 sm:size-[38px]" />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-[15px] font-extrabold tracking-tight text-ink-950 sm:text-base">
                Mâm Lốp <span className="text-brand-600">Anh Bảy</span>
              </span>
              <span className="truncate text-[10px] font-bold uppercase tracking-[0.1em] text-ink-500 sm:text-[11px]">
                <span className="text-brand-600">24/24H</span> · QL14 · ĐẮK LẮK
              </span>
            </span>
          </Link>

          <nav aria-label="Menu chính" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {navItems.slice(1).map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex min-h-12 items-center rounded-xl px-3.5 text-sm font-bold transition-colors ${
                        active
                          ? "bg-brand-50 text-brand-600"
                          : "text-ink-700 hover:bg-ink-100 hover:text-brand-600"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {/* Máy tính: hiện rõ số điện thoại + nút sao chép */}
            <div className="hidden items-center gap-2 lg:flex">
              <a
                href={siteConfig.links.call}
                className="btn-shine group inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-brand-500 px-4 font-bold text-white shadow-glow transition hover:bg-brand-600"
              >
                <Phone size={18} aria-hidden="true" />
                <span className="text-lg tabular-nums tracking-wide">{siteConfig.phone.display}</span>
              </a>
              <CopyPhoneButton variant="icon" />
            </div>

            {/* Điện thoại / Tablet */}
            <a
              href={siteConfig.links.call}
              className="btn-shine inline-flex min-h-12 items-center gap-1.5 rounded-xl bg-brand-500 px-3.5 text-xs font-extrabold text-white shadow-glow transition active:scale-95 sm:text-sm lg:hidden"
            >
              <Phone size={16} aria-hidden="true" />
              <span>Gọi</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-di-dong"
              aria-label={open ? "Đóng menu" : "Mở menu"}
              className="inline-flex size-12 cursor-pointer items-center justify-center rounded-xl border border-ink-200 bg-ink-50 text-ink-900 transition hover:border-brand-300 hover:bg-brand-50 active:scale-95 xl:hidden"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
        </div>
      </header>

      {/* Ngăn kéo Menu di động sáng hiện đại */}
      <AnimatePresence>
        {open && (
          <m.div
            id="menu-di-dong"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 top-24 z-50 overflow-y-auto border-t border-ink-200 bg-white/98 pb-28 backdrop-blur-xl sm:top-25 lg:top-29 xl:hidden"
          >
            <nav aria-label="Menu di động" className="container-page py-5">
              <ul className="space-y-2">
                {navItems.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-13 items-center justify-between rounded-xl border px-4 text-base font-bold transition active:scale-[0.99] ${
                          active
                            ? "border-brand-300 bg-brand-50 text-brand-700"
                            : "border-ink-200/80 bg-ink-50/70 text-ink-900 active:bg-brand-50"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronRight size={18} className={active ? "text-brand-600" : "text-ink-400"} aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 space-y-2.5">
                <a
                  href={siteConfig.links.call}
                  className="btn-shine inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl bg-brand-500 text-base font-extrabold text-white shadow-glow active:scale-[0.98]"
                >
                  <Phone size={20} aria-hidden="true" />
                  <span>Gọi ngay {siteConfig.phone.display}</span>
                </a>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={siteConfig.links.zalo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-zalo/30 bg-zalo/8 px-3 text-sm font-bold text-zalo active:scale-[0.98]"
                  >
                    <ZaloIcon size={20} className="text-zalo [--zalo-text:#fff]" />
                    <span>Nhắn Zalo</span>
                  </a>
                  <a
                    href={siteConfig.links.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink-200 bg-ink-50 px-3 text-sm font-semibold text-ink-900 active:scale-[0.98]"
                  >
                    <Navigation size={17} className="text-brand-600" aria-hidden="true" />
                    <span>Chỉ đường</span>
                  </a>
                </div>

                <CopyPhoneButton className="w-full" />
              </div>

              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-500">
                <MapPin size={15} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                <span>{siteConfig.address.full}</span>
              </p>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
