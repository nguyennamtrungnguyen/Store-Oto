import { getContactActions } from "@/lib/contact";
import { ContactIcon } from "@/components/icons/ContactIcon";

/**
 * Điện thoại (< 768px): thanh dock kính mờ trắng sáng nổi dưới đáy màn hình.
 * Đã căn rộng nút "Gọi ngay" (whitespace-nowrap) không bị cắt chữ "Gọi ..." trên mọi kích cỡ màn hình điện thoại.
 */
export function QuickContactBar() {
  const actions = getContactActions();
  const callAction = actions.find((a) => a.key === "call");
  const otherActions = actions.filter((a) => a.key !== "call");

  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-linear-to-t from-white via-white/85 to-transparent px-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-3 md:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-1 rounded-2xl border border-ink-200/90 bg-white/95 p-1.5 shadow-[0_-8px_30px_rgb(15_23_42/0.12)] backdrop-blur-xl">
        {callAction && (
          <a
            href={callAction.href}
            aria-label={`Gọi ngay ${callAction.description}`}
            className="btn-shine inline-flex min-h-13 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-3.5 text-[13px] font-extrabold whitespace-nowrap text-white shadow-glow transition active:scale-95"
          >
            <span className="relative inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white/20">
              <span className="absolute inset-0 animate-ring rounded-full bg-white/45" aria-hidden="true" />
              <ContactIcon name="call" size={14} className="relative" />
            </span>
            <span>Gọi ngay</span>
          </a>
        )}

        {otherActions.map((a) => (
          <a
            key={a.key}
            href={a.href}
            {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={a.label}
            className="flex min-h-13 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-bold leading-none text-ink-700 transition active:scale-95 active:bg-brand-50"
          >
            <ContactIcon
              name={a.key}
              size={20}
              className={
                a.key === "zalo"
                  ? "text-zalo [--zalo-text:#fff]"
                  : a.key === "facebook"
                    ? "text-facebook"
                    : "text-brand-600"
              }
            />
            <span className="max-w-full truncate">{a.shortLabel}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
