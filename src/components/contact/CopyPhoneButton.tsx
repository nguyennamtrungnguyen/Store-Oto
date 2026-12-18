"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/siteConfig";

interface CopyPhoneButtonProps {
  className?: string;
  /** "full" = có chữ; "icon" = chỉ biểu tượng */
  variant?: "full" | "icon";
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* thử cách dự phòng bên dưới */
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

export function CopyPhoneButton({ className = "", variant = "full" }: CopyPhoneButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const onClick = async () => {
    const ok = await copyText(siteConfig.phone.raw);
    setStatus(ok ? "copied" : "error");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2200);
  };

  const label = status === "copied" ? "Đã sao chép" : status === "error" ? "Không sao chép được" : "Sao chép số";
  // Tránh xung đột CSS với lớp `hidden` ở breakpoint gốc của Tailwind v4
  const displayClass = /\bhidden\b/.test(className) ? "" : "inline-flex";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${displayClass} min-h-12 min-w-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-4 text-sm font-bold text-ink-800 shadow-2xs transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 active:scale-95 ${className}`}
      aria-label={variant === "icon" ? `Sao chép số điện thoại ${siteConfig.phone.display}` : undefined}
    >
      {status === "copied" ? (
        <Check size={18} className="text-brand-600" aria-hidden="true" />
      ) : (
        <Copy size={18} className="text-brand-600" aria-hidden="true" />
      )}
      {variant === "full" && <span>{label}</span>}
      <span className="sr-only" aria-live="polite">
        {status === "copied" ? `Đã sao chép số ${siteConfig.phone.display}` : ""}
      </span>
    </button>
  );
}
