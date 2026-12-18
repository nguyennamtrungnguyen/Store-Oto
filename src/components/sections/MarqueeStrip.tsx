import { CircleDot, Clock3, Disc3, MapPin, PhoneCall, ShieldCheck, Wrench } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const ITEMS = [
  { icon: Clock3, text: "Hoạt động 24/24h xuyên ngày đêm – Kể cả lễ, Tết" },
  { icon: Wrench, text: "Vá xe · Vá lốp ô tô lưu động Đắk Lắk · Buôn Ma Thuột · QL14" },
  { icon: Disc3, text: "Mua bán & trao đổi Mâm Ô Tô Mới – Cũ" },
  { icon: CircleDot, text: "Nhận sửa tất cả các loại xe: từ xe con, bán tải đến xe tải nặng, xe container" },
  { icon: ShieldCheck, text: "Thống nhất chi phí rõ ràng trước khi làm" },
  { icon: MapPin, text: siteConfig.address.full },
  { icon: PhoneCall, text: `Gọi Anh Bảy: ${siteConfig.phone.display}` },
] as const;

/** Dải băng chạy tự động mượt vô tận đặt ngay phía trên Header */
export function MarqueeStrip() {
  return (
    <div
      aria-label="Điểm nổi bật của tiệm"
      className="relative flex h-8 items-center overflow-hidden bg-linear-to-r from-brand-700 via-brand-500 to-sky-600 text-white sm:h-9"
    >
      <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
        {[0, 1].map((loop) => (
          <ul key={loop} aria-hidden={loop === 1 ? "true" : undefined} className="flex items-center gap-7 pr-7">
            {ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={`${loop}-${item.text}`}
                  className="inline-flex items-center gap-2 text-[11px] font-bold tracking-wide sm:text-xs"
                >
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-white/18">
                    <Icon size={12} aria-hidden="true" />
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
