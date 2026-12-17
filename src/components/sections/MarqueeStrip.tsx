import { CircleDot, Disc3, MapPin, PhoneCall, ShieldCheck, Wrench } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const ITEMS = [
  { icon: Wrench, text: "Vá lốp ô tô lưu động tận nơi trên QL14" },
  { icon: Disc3, text: "Mua bán & trao đổi Mâm Ô Tô Mới – Cũ" },
  { icon: CircleDot, text: "Lốp xe con, Ruột ô tô nhiều kích cỡ" },
  { icon: ShieldCheck, text: "Thống nhất chi phí rõ ràng trước khi làm" },
  { icon: MapPin, text: siteConfig.address.full },
  { icon: PhoneCall, text: `Gọi Anh Bảy: ${siteConfig.phone.display}` },
] as const;

/** Dải băng chạy tự động mượt vô tận ngay dưới Hero */
export function MarqueeStrip() {
  return (
    <div
      aria-label="Điểm nổi bật của tiệm"
      className="relative overflow-hidden border-b border-brand-200/70 bg-linear-to-r from-brand-600 via-brand-500 to-sky-600 py-3 text-white"
    >
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {[0, 1].map((loop) => (
          <ul key={loop} aria-hidden={loop === 1 ? "true" : undefined} className="flex items-center gap-8 pr-8">
            {ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={`${loop}-${item.text}`} className="inline-flex items-center gap-2.5 text-xs font-bold tracking-wide sm:text-sm">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-white/18">
                    <Icon size={14} aria-hidden="true" />
                  </span>
                  <span className="whitespace-nowrap">{item.text}</span>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
