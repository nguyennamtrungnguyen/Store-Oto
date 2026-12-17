import { ArrowUpRight } from "lucide-react";
import { getContactActions } from "@/lib/contact";
import { ContactIcon } from "@/components/icons/ContactIcon";

const style: Record<string, string> = {
  call: "btn-shine bg-brand-500 text-white shadow-glow hover:bg-brand-600 border-transparent",
  zalo: "border-zalo/30 bg-zalo/6 text-ink-950 hover:border-zalo hover:bg-zalo/12",
  sms: "border-ink-200 bg-white text-ink-950 hover:border-brand-300 hover:bg-brand-50/60",
  facebook: "border-facebook/30 bg-facebook/6 text-ink-950 hover:border-facebook hover:bg-facebook/12",
  directions: "border-ink-200 bg-white text-ink-950 hover:border-brand-300 hover:bg-brand-50/60",
};

const iconStyle: Record<string, string> = {
  zalo: "text-zalo [--zalo-text:#fff]",
  facebook: "text-facebook",
  sms: "text-brand-600",
  directions: "text-brand-600",
};

/** Lưới nút liên hệ lớn (dùng trong khối Liên hệ và trang /lien-he) */
export function ContactActions({ className = "" }: { className?: string }) {
  const actions = getContactActions();

  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${className}`}>
      {actions.map((a) => (
        <li key={a.key} className={a.key === "call" ? "sm:col-span-2" : undefined}>
          <a
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`group flex min-h-16 items-center gap-4 rounded-2xl border px-5 py-3 shadow-2xs transition duration-200 hover:-translate-y-0.5 active:scale-[0.99] ${style[a.key]}`}
          >
            <ContactIcon name={a.key} size={26} className={iconStyle[a.key]} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-bold">{a.label}</span>
              <span className={`text-sm ${a.key === "call" ? "text-lg font-extrabold text-white tabular-nums" : "text-ink-500"}`}>
                {a.description}
              </span>
            </span>
            {a.external && (
              <ArrowUpRight size={18} className="shrink-0 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
