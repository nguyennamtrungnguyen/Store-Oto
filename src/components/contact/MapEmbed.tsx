"use client";

import { ExternalLink, Globe, Map as MapIcon, MapPinned, Navigation } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";

const RAW_MAPS_KEY = (process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY ?? "").trim().replace(/^["']|["']$/g, "");
const MAPS_KEY = /^AIza[0-9A-Za-z_-]{35}$/.test(RAW_MAPS_KEY) ? RAW_MAPS_KEY : "";

type MapMode = "satellite" | "roadmap";

/**
 * Bản đồ Google Maps tích hợp 2 chế độ:
 * - "satellite" (Mặc định): Không ảnh Vệ tinh thực tế 3D thấy rõ mái tiệm, sân & cây xăng kế bên trên QL14.
 * - "roadmap": Bản đồ đường đi 2D truyền thống.
 * Kèm nút mở thẳng Góc nghiêng 3D (Earth 45°) trên Google Maps.
 */
export function MapEmbed({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<MapMode>("satellite");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "350px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { lat, lng, placeId, embedPlaceUrl, embedSatelliteUrl } = siteConfig.geo;
  const src = MAPS_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(MAPS_KEY)}&q=place_id:${encodeURIComponent(placeId)}&center=${lat},${lng}&zoom=${mode === "satellite" ? 18 : 16}&maptype=${mode}&language=vi&region=VN`
    : mode === "satellite"
      ? embedSatelliteUrl
      : embedPlaceUrl;

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Thanh chuyển đổi chế độ xem Vệ tinh thực tế / Bản đồ 2D / Góc nghiêng 3D */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Chọn chế độ hiển thị bản đồ"
          className="inline-grid grid-cols-2 gap-1 rounded-2xl border border-brand-200 bg-brand-50/80 p-1"
        >
          <button
            type="button"
            onClick={() => setMode("satellite")}
            aria-pressed={mode === "satellite"}
            className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 sm:px-4 sm:text-sm ${
              mode === "satellite"
                ? "bg-brand-500 text-white shadow-glow"
                : "text-brand-700 hover:bg-white/80"
            }`}
          >
            <Globe size={16} aria-hidden="true" />
            <span>Vệ tinh thực tế</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("roadmap")}
            aria-pressed={mode === "roadmap"}
            className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 sm:px-4 sm:text-sm ${
              mode === "roadmap"
                ? "bg-brand-500 text-white shadow-glow"
                : "text-brand-700 hover:bg-white/80"
            }`}
          >
            <MapIcon size={16} aria-hidden="true" />
            <span>Bản đồ đường</span>
          </button>
        </div>

        <a
          href={siteConfig.links.maps3d}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3.5 text-xs font-bold text-brand-700 shadow-2xs transition hover:border-brand-400 hover:bg-brand-50 active:scale-95 sm:text-sm"
        >
          <span>Xoay 3D trên Maps</span>
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      <div
        ref={ref}
        className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-ink-200 bg-brand-50/50 shadow-card sm:aspect-video"
      >
        {visible ? (
          <iframe
            key={mode}
            title={`Bản đồ vị trí ${siteConfig.name} – ${siteConfig.address.full}`}
            src={src}
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_40%,rgb(37_99_235/0.12),transparent_65%)] p-6 text-center">
            <MapPinned size={40} className="text-brand-600" aria-hidden="true" />
            <div>
              <p className="font-bold text-ink-950">{siteConfig.address.full}</p>
              <p className="mt-1 text-sm text-ink-500">Đang tải bản đồ Google Maps…</p>
            </div>
            <a
              href={siteConfig.links.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand-500 px-5 font-bold text-white shadow-glow"
            >
              <Navigation size={18} aria-hidden="true" /> Chỉ đường tới tiệm
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
