import { getContactActions } from "@/lib/contact";
import { ContactIcon } from "@/components/icons/ContactIcon";

const colorFor: Record<string, string> = {
  call: "bg-brand-500 text-white hover:bg-brand-600",
  zalo: "bg-white text-zalo [--zalo-text:#fff] ring-ink-200 hover:bg-zalo hover:text-white hover:[--zalo-text:#0068ff] hover:ring-zalo",
  sms: "bg-white text-brand-600 ring-ink-200 hover:bg-brand-50 hover:ring-brand-300",
  facebook: "bg-facebook text-white ring-facebook/30 hover:brightness-110",
  directions: "bg-white text-brand-600 ring-ink-200 hover:bg-brand-50 hover:ring-brand-300",
};

/** iPad và máy tính (≥ 768px): cụm nút nổi góc phải dưới trên nền sáng */
export function FloatingContact() {
  const actions = getContactActions();
  const call = actions.find((a) => a.key === "call");
  const others = actions.filter((a) => a.key !== "call");

  return (
    <nav aria-label="Liên hệ nhanh" className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
      <ul className="flex flex-col items-end gap-3">
        {others.map((a) => (
          <li key={a.key} className="group relative flex items-center">
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-xl border border-ink-200 bg-white px-3.5 py-1.5 text-sm font-bold text-ink-900 opacity-0 shadow-lg transition-all duration-200 group-focus-within:opacity-100 group-hover:-translate-x-1 group-hover:opacity-100">
              {a.label}
            </span>
            <a
              href={a.href}
              {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={a.label}
              className={`inline-flex size-13 items-center justify-center rounded-full shadow-md ring-1 transition duration-200 hover:-translate-y-0.5 ${colorFor[a.key]}`}
            >
              <ContactIcon name={a.key} size={24} />
            </a>
          </li>
        ))}
      </ul>
      {call && (
        <a
          href={call.href}
          className="btn-shine relative inline-flex min-h-14 items-center gap-3 rounded-full bg-brand-500 py-2 pl-2 pr-5 font-bold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-brand-600"
        >
          <span className="relative inline-flex size-11 items-center justify-center rounded-full bg-white text-brand-600">
            <span className="absolute inset-0 animate-ring rounded-full bg-white/70" aria-hidden="true" />
            <ContactIcon name="call" size={20} className="relative" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-100">Gọi Anh Bảy · 24/24h</span>
            <span className="text-lg tabular-nums">{call.description}</span>
          </span>
        </a>
      )}
    </nav>
  );
}
