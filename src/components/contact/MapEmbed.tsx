"use client";

import { MapPinned, Navigation } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";

const MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY ?? "";

/**
 * Google Maps hiển thị đúng địa điểm "Mâm lốp ô tô Anh Bảy" (Place ID ChIJi8DrQQD7cTERnfaDU89FQ3c).
 */
export function MapEmbed({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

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

  const { lat, lng, placeId, embedPlaceUrl } = siteConfig.geo;
  const src = MAPS_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(MAPS_KEY)}&q=place_id:${encodeURIComponent(placeId)}&center=${lat},${lng}&zoom=16&language=vi&region=VN`
    : embedPlaceUrl;

  return (
    <div
      ref={ref}
      className={`relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-ink-200 bg-brand-50/50 shadow-card sm:aspect-video ${className}`}
    >
      {visible ? (
        <iframe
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
  );
}
