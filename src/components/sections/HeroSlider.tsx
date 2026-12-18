"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { images, type SiteImage } from "@/data/siteConfig";
import { Picture } from "@/components/ui/Picture";

interface HeroSlide {
  tag: string;
  caption: string;
  image: SiteImage;
  fit: "cover" | "contain";
}

const SLIDES: HeroSlide[] = [
  {
    tag: "Toàn cảnh tiệm QL14",
    caption: "Cơ Sở Mâm Lốp Anh Bảy nằm ngay cạnh cây xăng KM 19, QL14, xã Cuôr Đăng",
    image: images.hero,
    fit: "cover",
  },
  {
    tag: "Bảng hiệu & xưởng",
    caption: "Không gian làm lốp, kích thủy lực & mâm lốp sẵn hàng tại tiệm",
    image: images.tiem,
    fit: "contain",
  },
  {
    tag: "Lốp mới nguyên tem",
    caption: "Đầy đủ lốp từ xe con, bán tải đến lốp xe tải nặng & đầu kéo container",
    image: images.lopMoi,
    fit: "contain",
  },
  {
    tag: "Mâm ô tô Mới & Cũ",
    caption: "Mua bán, trao đổi mâm ô tô – kiểm tra kỹ trước khi bàn giao",
    image: images.mam,
    fit: "cover",
  },
  {
    tag: "Lốp tuyển còn gai",
    caption: "Lốp mới đi đường dài & lốp cũ còn gai tiết kiệm làm dự phòng",
    image: images.lop,
    fit: "contain",
  },
];

const AUTO_INTERVAL_MS = 4200;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(next, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused, next, index]);

  const slide = SLIDES[index];

  return (
    <div
      className="group relative overflow-hidden rounded-3xl border border-white/90 bg-white/92 p-2 shadow-[0_22px_54px_-12px_rgb(15_23_42/0.24)] backdrop-blur-md sm:p-2.5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        const end = e.changedTouches[0]?.clientX ?? null;
        if (start !== null && end !== null) {
          const delta = end - start;
          if (delta < -40) next();
          else if (delta > 40) prev();
        }
        touchStartX.current = null;
        setPaused(false);
      }}
      aria-roledescription="carousel"
      aria-label="Hình ảnh thực tế tại Cơ Sở Mâm Lốp Anh Bảy"
    >
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-brand-100">
        <AnimatePresence mode="sync" initial={false}>
          <m.div
            key={slide.image.base}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            {slide.fit === "contain" && (
              <Picture
                image={slide.image}
                alt=""
                sizes="320px"
                className="pointer-events-none absolute inset-0 size-full scale-115 object-cover opacity-75 blur-xl"
              />
            )}
            <Picture
              image={slide.image}
              priority={index === 0}
              sizes="(min-width: 1024px) 42vw, 92vw"
              className={`relative size-full ${
                slide.fit === "cover" ? "object-cover" : "object-contain drop-shadow-md"
              }`}
            />
          </m.div>
        </AnimatePresence>

        {/* Lớp phủ chân ảnh đọc chữ rõ nét */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-ink-950/88 via-ink-950/45 to-transparent"
        />

        {/* Nhãn góc trên */}
        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/95 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
            {slide.tag}
          </span>
        </div>

        {/* Nút Trước / Tiếp theo */}
        <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Ảnh trước"
            className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/92 text-ink-950 shadow-md backdrop-blur-md transition hover:bg-white active:scale-95"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Ảnh tiếp theo"
            className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/92 text-ink-950 shadow-md backdrop-blur-md transition hover:bg-white active:scale-95"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        {/* Chú thích & thanh tiến trình từng slide */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 px-3.5 pb-3 pt-4 sm:px-4 sm:pb-3.5">
          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={slide.caption}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-xs font-semibold leading-snug text-white sm:text-sm"
            >
              {slide.caption}
            </m.p>
          </AnimatePresence>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Chọn slide">
            {SLIDES.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.tag}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Xem slide ${i + 1}: ${s.tag}`}
                  onClick={() => setIndex(i)}
                  className="flex min-h-6 flex-1 cursor-pointer items-center py-2"
                >
                  <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/30">
                    {active && (
                      <m.span
                        key={`${index}-${paused ? "p" : "r"}`}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: paused ? 0.2 : AUTO_INTERVAL_MS / 1000,
                          ease: "linear",
                        }}
                        className="absolute inset-y-0 left-0 rounded-full bg-sky-400"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
