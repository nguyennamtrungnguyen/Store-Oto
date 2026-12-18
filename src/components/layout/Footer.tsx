import Link from "next/link";
import { Clock3, MapPin, Phone } from "lucide-react";
import { navItems, services, siteConfig } from "@/data/siteConfig";
import { dakLakZones } from "@/data/dakLakAreas";
import { LogoMark } from "@/components/icons/BrandIcons";
import { CopyPhoneButton } from "@/components/contact/CopyPhoneButton";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-200 bg-white pb-28 md:pb-10">
      <div className="container-page grid grid-cols-2 gap-8 py-10 sm:py-12 lg:grid-cols-4 lg:gap-10">
        <div className="col-span-2">
          <Link href="/" className="inline-flex min-h-12 items-center gap-3">
            <LogoMark size={42} />
            <span className="text-lg font-extrabold text-ink-950">{siteConfig.name}</span>
          </Link>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-500">{siteConfig.tagline}.</p>
          <address className="mt-5 space-y-3 text-sm not-italic text-ink-700">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
              <span>{siteConfig.address.full}</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-brand-600" aria-hidden="true" />
              <a
                href={siteConfig.links.call}
                className="inline-flex min-h-12 items-center text-lg font-extrabold text-brand-600 tabular-nums hover:text-brand-700"
              >
                {siteConfig.phone.display}
              </a>
              <CopyPhoneButton variant="icon" className="hidden md:inline-flex" />
            </p>
            <p className="flex items-start gap-3">
              <Clock3 size={18} className="mt-0.5 shrink-0 text-brand-600" aria-hidden="true" />
              <span>{siteConfig.hours.display ?? "Giờ làm việc: đang cập nhật – vui lòng gọi trước"}</span>
            </p>
          </address>
        </div>

        <nav aria-label="Dịch vụ">
          <h2 className="text-sm font-bold uppercase tracking-wider text-ink-950">Dịch vụ</h2>
          <ul className="mt-3">
            {services.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="inline-flex min-h-12 items-center text-sm font-medium text-ink-600 transition hover:text-brand-600"
                >
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/va-xe-luu-dong-dak-lak/"
                className="inline-flex min-h-12 items-center text-sm font-medium text-ink-600 transition hover:text-brand-600"
              >
                Vá xe lưu động Đắk Lắk &amp; BMT
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Liên kết">
          <h2 className="text-sm font-bold uppercase tracking-wider text-ink-950">Liên kết</h2>
          <ul className="mt-3">
            {navItems
              .filter((n) => n.href === "/" || n.href === "/lien-he/")
              .map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="inline-flex min-h-12 items-center text-sm font-medium text-ink-600 transition hover:text-brand-600"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            <li>
              <a
                href={siteConfig.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center text-sm font-medium text-ink-600 transition hover:text-brand-600"
              >
                Chỉ đường Google Maps
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container-page border-t border-ink-200/80 pt-5">
        <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
          Vá lốp xe lưu động gần nhất 24/24h toàn tỉnh Đắk Lắk:
        </p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {dakLakZones.map((z) => (
            <li key={z.slug}>
              <Link
                href={`/khu-vuc/${z.slug}/`}
                className="inline-flex min-h-12 items-center text-xs font-semibold text-ink-600 transition hover:text-brand-600"
              >
                {z.shortName}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-page border-t border-ink-200/80 pt-5 text-xs text-ink-500">
        © {year} {siteConfig.name} · {siteConfig.address.full}.
      </div>
    </footer>
  );
}
