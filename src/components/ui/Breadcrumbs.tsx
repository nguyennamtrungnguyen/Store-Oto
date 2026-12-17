import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Đường dẫn trang" className="mb-3 sm:mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight size={15} className="text-ink-400" aria-hidden="true" />}
                {isLast ? (
                  <span aria-current="page" className="font-bold text-brand-600">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="inline-flex min-h-12 items-center font-medium text-ink-600 transition hover:text-brand-600"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
