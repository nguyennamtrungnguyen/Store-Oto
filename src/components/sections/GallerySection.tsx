"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { gallery } from "@/data/siteConfig";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";

const SLIDE_MS = 3600;

export function GallerySection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hoverPaused, setHoverPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const isRunning = playing && !hoverPaused;

  const next = useCallback(() => {
    setActive((i) => (i + 1) % gallery.length);
  }, []);

  const prev = useCallback(() => {
    setActive((i) => (i - 1 + gallery.length) % gallery.length);
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(next, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [isRunning, next, active]);

  const current = gallery[active];

  return (
    <section
      id="thu-vien"
      aria-labelledby="tieu-de-thu-vien"
      className="border-b border-brand-100 bg-white py-12 sm:py-20"
    >
      <div className="container-page">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
              Hình ảnh công việc
            </p>
            <h2 id="tieu-de-thu-vien" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
              Vá lốp lưu động, <span className="text-brand-600">mâm lốp &amp; đồ nghề</span> tại xưởng
            </h2>
          </Reveal>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Tạm dừng tự động chuyển ảnh" : "Bật tự động chuyển ảnh"}
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-xl border border-brand-200 bg-brand-50 text-brand-600 transition hover:bg-brand-100 active:scale-95"
              >
                {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
              </button>
              <button
                type="button"
                onClick={prev}
                aria-label="Ảnh trước"
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-800 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-600 active:scale-95"
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Ảnh tiếp theo"
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-xl bg-brand-500 text-white shadow-glow transition hover:bg-brand-600 active:scale-95"
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Khung Slider tự động + danh sách ảnh thu nhỏ */}
        <div
          className="mt-7 grid items-start gap-4 sm:mt-9 lg:grid-cols-12 lg:gap-6"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
        >
          {/* Khung ảnh chính tự động trượt */}
          <div
            className="surface min-w-0 overflow-hidden border-brand-200/80 p-2 sm:p-3 lg:col-span-8"
            onTouchStart={(e) => {
              setHoverPaused(true);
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
              setHoverPaused(false);
            }}
          >
            <div className="relative aspect-4/4 w-full overflow-hidden rounded-xl bg-brand-100 sm:aspect-16/10">
              <AnimatePresence mode="sync" initial={false}>
                <m.div
                  key={current.base}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {current.width < current.height && (
                    <Picture
                      image={current}
                      alt=""
                      sizes="320px"
                      className="pointer-events-none absolute inset-0 size-full scale-115 object-cover opacity-75 blur-xl"
                    />
                  )}
                  <Picture
                    image={current}
                    sizes="(min-width: 1024px) 66vw, 100vw"
                    className={`relative size-full ${
                      current.width >= current.height ? "object-cover" : "object-contain drop-shadow-md"
                    }`}
                  />
                </m.div>
              </AnimatePresence>

              <span className="absolute left-3 top-3 rounded-full bg-brand-600/95 px-3 py-1 text-xs font-extrabold tabular-nums text-white shadow-md backdrop-blur-sm">
                0{active + 1} / 0{gallery.length}
              </span>

              {/* Thanh tiến trình chạy tự động */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-white/40">
                {isRunning && (
                  <m.div
                    key={active}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                    className="h-full bg-brand-500"
                  />
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
              <p className="text-xs font-semibold leading-relaxed text-ink-700 sm:text-sm">{current.alt}</p>
              <span className="shrink-0 text-[11px] font-bold text-brand-600 sm:hidden">Vuốt ngang →</span>
            </div>
          </div>

          {/* Dải ảnh thu nhỏ chọn nhanh */}
          <ul
            aria-label="Chọn hình ảnh trong thư viện"
            className="-mx-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:col-span-4 lg:grid-cols-2"
          >
            {gallery.map((img, idx) => {
              const isCurrent = idx === active;
              return (
                <li key={img.base} className="w-28 shrink-0 snap-start sm:w-auto sm:shrink">
                  <button
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`Xem ảnh ${idx + 1}: ${img.alt}`}
                    aria-current={isCurrent ? "true" : undefined}
                    className={`group relative block w-full cursor-pointer overflow-hidden rounded-xl border-2 bg-white p-1 text-left transition duration-200 active:scale-95 ${
                      isCurrent
                        ? "border-brand-500 bg-brand-50 shadow-glow"
                        : "border-ink-200/80 opacity-80 hover:border-brand-300 hover:opacity-100"
                    }`}
                  >
                    <div className="aspect-4/3 w-full overflow-hidden rounded-lg bg-brand-50">
                      <Picture
                        image={img}
                        sizes="(min-width: 1024px) 16vw, 120px"
                        className="size-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
