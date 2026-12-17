import type { Condition } from "@/data/siteConfig";

export function ConditionBadge({ condition }: { condition: Condition }) {
  const isNew = condition === "moi";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider shadow-2xs ${
        isNew
          ? "border-brand-300 bg-brand-500 text-white"
          : "border-ink-200 bg-white/95 text-ink-800"
      }`}
    >
      {isNew ? "Mới" : "Cũ"}
    </span>
  );
}
