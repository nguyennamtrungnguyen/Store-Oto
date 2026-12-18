import { Clock3, Compass, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { ContactActions } from "@/components/contact/ContactActions";
import { CopyPhoneButton } from "@/components/contact/CopyPhoneButton";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { FacebookIcon } from "@/components/icons/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

interface ContactSectionProps {
  /** Dùng trên trang chủ (h2) hoặc ẩn tiêu đề khi đã có H1 ở trang /lien-he */
  showHeading?: boolean;
  /** Bật/tắt bản đồ (tắt ở cuối trang chủ khi đã có bản đồ ở ngay dưới Hero để tránh nạp 2 iframe) */
  showMap?: boolean;
}

export function ContactSection({ showHeading = true, showMap = true }: ContactSectionProps) {
  return (
    <section id="lien-he" aria-labelledby={showHeading ? "tieu-de-lien-he" : undefined} className="bg-white py-12 sm:py-20">
      <div className="container-page">
        {showHeading && (
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
              Liên hệ nhanh · Mở cửa 24/24h
            </p>
            <h2 id="tieu-de-lien-he" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
              Gọi <span className="text-brand-600">Anh Bảy 24/24h</span> hoặc nhắn Zalo
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
              Cần vá lốp lưu động, hỏi cỡ mâm – lốp – ruột ô tô còn sẵn hay nhận chỉ đường tới tiệm ở xã Cuôr Đăng, Đắk Lắk.
            </p>
          </Reveal>
        )}

        <div
          className={`${showHeading ? "mt-7 sm:mt-10" : ""} grid items-start gap-6 sm:gap-8 ${
            showMap ? "lg:grid-cols-12" : "lg:grid-cols-2"
          }`}
        >
          <div className={showMap ? "min-w-0 space-y-5 lg:col-span-5" : "contents"}>
            {/* Hộp số điện thoại nổi bật nền trắng viền xanh */}
            <Reveal direction="left" className="surface border-brand-200/80 p-5 sm:p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-brand-600">Số điện thoại trực tiếp</p>
              <div className="mt-2 flex flex-col gap-2.5 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
                <a
                  href={siteConfig.links.call}
                  className="inline-flex min-h-12 items-center gap-2.5 text-2xl font-black tracking-wide text-brand-600 tabular-nums transition hover:text-brand-700 sm:text-3xl"
                >
                  <Phone size={22} className="shrink-0 text-brand-600 sm:size-6" aria-hidden="true" />
                  <span>{siteConfig.phone.display}</span>
                </a>
                <CopyPhoneButton className="w-full min-[420px]:w-auto" />
              </div>

              <dl className="mt-4 space-y-3 border-t border-ink-100 pt-4 text-sm sm:mt-5 sm:space-y-3.5 sm:pt-5">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-ink-950">Địa chỉ</dt>
                    <dd className="mt-0.5 text-ink-600">{siteConfig.address.full}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Compass size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-ink-950">Tọa độ GPS</dt>
                    <dd className="mt-0.5 tabular-nums text-ink-600">
                      {siteConfig.geo.lat}, {siteConfig.geo.lng}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-ink-950">Giờ làm việc</dt>
                    <dd className="mt-0.5 font-semibold text-brand-700">
                      {siteConfig.hours.display ?? "[Đang cập nhật giờ làm việc – vui lòng gọi trước]"}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FacebookIcon size={18} className="mt-0.5 shrink-0 text-brand-600" />
                  <div>
                    <dt className="font-bold text-ink-950">Facebook</dt>
                    <dd className="mt-0.5 text-ink-600">
                      {siteConfig.links.facebook ? (
                        <a
                          href={siteConfig.links.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-12 items-center font-bold text-brand-600 underline underline-offset-4 hover:text-brand-700"
                        >
                          Mở trang Facebook của tiệm
                        </a>
                      ) : (
                        <span>[Đang cập nhật link Facebook]</span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            <Reveal direction="right" delay={0.06}>
              <ContactActions />
            </Reveal>
          </div>

          {showMap && (
            <Reveal direction="right" delay={0.08} className="min-w-0 lg:col-span-7">
              <MapEmbed />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
