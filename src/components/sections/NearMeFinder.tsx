"use client";

import Link from "next/link";
import { ArrowRight, Check, Copy, LocateFixed, MapPin, MessageSquareText, Phone, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { dakLakZones } from "@/data/dakLakAreas";
import { siteConfig } from "@/data/siteConfig";

/** Bỏ dấu tiếng Việt để tài xế gõ không dấu trên điện thoại vẫn tìm trúng xã/phường/tuyến đường */
function normalizeVi(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Tính khoảng cách đường chim bay (km) từ vị trí GPS hiện tại tới cơ sở KM 19 QL14 */
function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

interface GpsState {
  status: "idle" | "loading" | "ready" | "error";
  lat?: number;
  lng?: number;
  distanceKm?: number;
  errorMsg?: string;
}

export function NearMeFinder() {
  const [query, setQuery] = useState("");
  const [gps, setGps] = useState<GpsState>({ status: "idle" });
  const [copiedGps, setCopiedGps] = useState(false);

  const normalizedQuery = useMemo(() => normalizeVi(query), [query]);

  const filteredZones = useMemo(() => {
    if (!normalizedQuery) return dakLakZones;
    return dakLakZones.filter((zone) => {
      const haystack = normalizeVi(
        [zone.shortName, ...zone.districts, ...zone.roads, ...zone.communesAndWards].join(" "),
      );
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  const handleLocateMe = () => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setGps({
        status: "error",
        errorMsg: "Trình duyệt không hỗ trợ GPS. Bạn hãy gọi trực tiếp 0914 146 300 nhé.",
      });
      return;
    }
    setGps({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        const distanceKm = Number(
          haversineKm(lat, lng, siteConfig.geo.lat, siteConfig.geo.lng).toFixed(1),
        );
        setGps({ status: "ready", lat, lng, distanceKm });
      },
      () => {
        setGps({
          status: "error",
          errorMsg: "Chưa bật quyền vị trí trên điện thoại. Bạn hãy gọi trực tiếp hoặc gửi vị trí qua Zalo.",
        });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 },
    );
  };

  const mapsPinUrl =
    gps.status === "ready" && gps.lat !== undefined && gps.lng !== undefined
      ? `https://maps.google.com/?q=${gps.lat},${gps.lng}`
      : "";

  const smsHref = mapsPinUrl
    ? `sms:${siteConfig.phone.raw}?body=${encodeURIComponent(
        `Anh Bay oi, xe toi can cuu ho/va lop tai vi tri GPS: ${mapsPinUrl}`,
      )}`
    : siteConfig.links.sms;

  const copyGpsToClipboard = async () => {
    if (!mapsPinUrl) return;
    try {
      await navigator.clipboard.writeText(`Vị trí xe cần vá lốp: ${mapsPinUrl}`);
      setCopiedGps(true);
      window.setTimeout(() => setCopiedGps(false), 2400);
    } catch {
      /* bỏ qua nếu trình duyệt chặn clipboard */
    }
  };

  return (
    <div className="mt-7 space-y-6 sm:mt-9">
      {/* Hộp Định vị GPS khẩn cấp cho người đang tìm "vá lốp xe lưu động gần nhất" */}
      <div className="rounded-3xl border border-brand-200 bg-linear-to-br from-brand-50 via-white to-sky-50 p-4 shadow-card sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-wider text-brand-600">
              Hỗ trợ khẩn cấp 24/24h toàn địa phận Đắk Lắk
            </p>
            <h3 className="mt-1 text-lg font-extrabold text-ink-950 sm:text-xl">
              Đang hư xe giữa đường nhưng không rõ tên xã, tên đường?
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-ink-600 sm:text-sm">
              Bấm nút bên dưới để lấy chính xác tọa độ GPS chỗ xe bạn đang dừng rồi gửi SMS hoặc Zalo 1 chạm cho Anh Bảy (dùng được cả khi sóng 4G yếu).
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleLocateMe}
              disabled={gps.status === "loading"}
              className="btn-shine inline-flex min-h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-extrabold text-white shadow-glow transition hover:bg-brand-600 active:scale-95 disabled:opacity-70"
            >
              <LocateFixed size={18} className={gps.status === "loading" ? "animate-spin" : ""} aria-hidden="true" />
              <span>
                {gps.status === "loading" ? "Đang lấy tọa độ GPS…" : "Định vị GPS chỗ tôi đứng"}
              </span>
            </button>

            <a
              href={siteConfig.links.call}
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border border-brand-200 bg-white px-4 text-sm font-extrabold text-brand-700 shadow-2xs transition hover:border-brand-400 hover:bg-brand-50 active:scale-95"
            >
              <Phone size={17} aria-hidden="true" />
              <span>Gọi {siteConfig.phone.display}</span>
            </a>
          </div>
        </div>

        {gps.status === "error" && (
          <p className="mt-3 rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-xs font-medium text-ink-700 sm:text-sm">
            {gps.errorMsg}
          </p>
        )}

        {gps.status === "ready" && (
          <div className="mt-4 rounded-2xl border border-brand-300 bg-white p-4 shadow-2xs">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs sm:text-sm">
                <p className="font-extrabold text-ink-950">
                  Đã lấy được vị trí GPS của bạn:{" "}
                  <span className="font-black text-brand-600 tabular-nums">
                    {gps.lat}, {gps.lng}
                  </span>
                </p>
                <p className="mt-0.5 text-ink-600">
                  Khoảng cách đường chim bay tới cơ sở Anh Bảy (KM 19 QL14, Cuôr Đăng):{" "}
                  <strong className="text-ink-950">~{gps.distanceKm} km</strong>. Gửi tọa độ này để Anh Bảy báo thời gian tới ngay:
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:flex">
                <a
                  href={smsHref}
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-4 text-xs font-extrabold text-white shadow-glow transition hover:bg-brand-600 active:scale-95 sm:text-sm"
                >
                  <MessageSquareText size={16} aria-hidden="true" />
                  <span>Gửi SMS kèm tọa độ</span>
                </a>

                <button
                  type="button"
                  onClick={copyGpsToClipboard}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-brand-200 bg-brand-50 px-4 text-xs font-bold text-brand-700 transition hover:bg-brand-100 active:scale-95 sm:text-sm"
                >
                  {copiedGps ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  <span>{copiedGps ? "Đã sao chép vị trí" : "Sao chép gửi Zalo"}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Ô tìm kiếm xã, phường, tuyến đường, quốc lộ bất kỳ tại Đắk Lắk */}
      <div className="relative">
        <label htmlFor="tim-xa-phuong-dak-lak" className="sr-only">
          Tìm xã, phường, huyện hoặc tên đường tại Đắk Lắk
        </label>
        <Search
          size={19}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-600"
          aria-hidden="true"
        />
        <input
          id="tim-xa-phuong-dak-lak"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhập tên xã, phường, huyện hoặc tên đường ở Đắk Lắk (vd: Tân An, Hà Huy Tập, Quảng Phú, Đèo Hà Lan, Phước An, QL26...)"
          className="min-h-14 w-full rounded-2xl border border-brand-200 bg-white pl-11 pr-12 text-sm font-medium text-ink-950 shadow-2xs placeholder:text-ink-400 focus:border-brand-500 focus:outline-none sm:text-base"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Xóa từ khóa tìm kiếm"
            className="absolute right-2 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-ink-500 hover:bg-ink-100 hover:text-ink-900"
          >
            <X size={18} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Lưới 6 cụm tuyến đường & 15 huyện/thị/thành phố toàn tỉnh Đắk Lắk */}
      {filteredZones.length === 0 ? (
        <div className="surface border-brand-200 p-6 text-center">
          <p className="text-sm font-bold text-ink-950 sm:text-base">
            Mọi xã, phường và tuyến đường nhánh trong địa phận tỉnh Đắk Lắk đều được Anh Bảy tiếp nhận tư vấn cứu hộ 24/24h!
          </p>
          <p className="mt-1 text-xs text-ink-600 sm:text-sm">
            Bạn hãy gọi trực tiếp để Anh Bảy kiểm tra vị trí &ldquo;{query}&rdquo; và hỗ trợ ngay.
          </p>
          <a
            href={siteConfig.links.call}
            className="btn-shine mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-extrabold text-white shadow-glow"
          >
            <Phone size={17} aria-hidden="true" />
            <span>Gọi ngay {siteConfig.phone.display}</span>
          </a>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredZones.map((zone) => (
            <li key={zone.slug} className="flex">
              <article className="surface flex w-full flex-col justify-between border-brand-100 p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-card-hover">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-extrabold text-brand-700 ring-1 ring-brand-200/80">
                    <MapPin size={12} className="text-brand-600" aria-hidden="true" />
                    {zone.corridorBadge}
                  </span>

                  <h3 className="mt-3 text-lg font-extrabold text-ink-950">
                    <Link href={`/khu-vuc/${zone.slug}/`} className="hover:text-brand-600">
                      {zone.shortName}
                    </Link>
                  </h3>

                  <p className="mt-1.5 text-xs font-semibold text-brand-700">
                    {zone.roads[0]}
                  </p>

                  <ul
                    aria-label={`Các xã phường tại ${zone.shortName}`}
                    className="mt-3 flex flex-wrap gap-1.5 border-t border-ink-100 pt-3"
                  >
                    {zone.communesAndWards.slice(0, 9).map((place) => (
                      <li
                        key={place}
                        className="rounded-lg bg-brand-50/70 px-2 py-0.5 text-[11px] font-semibold text-ink-700"
                      >
                        {place}
                      </li>
                    ))}
                    {zone.communesAndWards.length > 9 && (
                      <li className="rounded-lg bg-ink-100 px-2 py-0.5 text-[11px] font-bold text-brand-700">
                        +{zone.communesAndWards.length - 9} xã/phường
                      </li>
                    )}
                  </ul>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-ink-100 pt-3.5">
                  <a
                    href={siteConfig.links.call}
                    className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-3 text-xs font-extrabold text-white shadow-2xs transition hover:bg-brand-600 active:scale-95 sm:text-sm"
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span>Gọi cứu hộ</span>
                  </a>
                  <Link
                    href={`/khu-vuc/${zone.slug}/`}
                    className="inline-flex min-h-12 items-center justify-center gap-1 rounded-xl border border-brand-200 bg-brand-50/70 px-3 text-xs font-bold text-brand-700 transition hover:border-brand-400 hover:bg-brand-100 active:scale-95 sm:text-sm"
                  >
                    <span>Tuyến đường</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
