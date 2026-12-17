import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Logo Zalo đơn giản hóa */
export function ZaloIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.5C6.48 2.5 2 6.36 2 11.12c0 2.6 1.34 4.93 3.45 6.51-.13 1.08-.6 2.3-1.6 3.29 0 0 2.75-.06 4.66-1.6 1.08.3 2.25.47 3.49.47 5.52 0 10-3.86 10-8.62S17.52 2.5 12 2.5Z"
        fill="currentColor"
      />
      <text
        x="12"
        y="13.9"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="800"
        fontFamily="Arial, Helvetica, sans-serif"
        fill="var(--zalo-text, #ffffff)"
      >
        Zalo
      </text>
    </svg>
  );
}

export function FacebookIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M13.5 21.95V14.2h2.6l.4-3.03h-3V9.24c0-.88.25-1.47 1.5-1.47h1.6V5.06a21.4 21.4 0 0 0-2.33-.12c-2.3 0-3.88 1.4-3.88 3.98v2.25H7.8v3.03h2.6v7.75C5.6 21.36 2 17.12 2 12 2 6.48 6.48 2 12 2s10 4.48 10 10c0 4.98-3.64 9.1-8.5 9.95Z" />
    </svg>
  );
}

/** Logo mâm lốp showroom sáng xanh dương */
export function LogoMark({ size = 40, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" {...props}>
      <circle cx="24" cy="24" r="22" fill="#eff6ff" stroke="#2563eb" strokeWidth="4" />
      <circle cx="24" cy="24" r="13" fill="#ffffff" stroke="#3b82f6" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="4" fill="#1d4ed8" />
      <g stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round">
        <path d="M24 11v8" />
        <path d="M36.4 20l-7.6 2.5" />
        <path d="M31.6 34.5l-4.7-6.5" />
        <path d="M16.4 34.5l4.7-6.5" />
        <path d="M11.6 20l7.6 2.5" />
      </g>
    </svg>
  );
}
