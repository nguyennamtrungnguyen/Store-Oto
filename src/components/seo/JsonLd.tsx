import type { JsonLdObject } from "@/lib/seo";

/** Chèn dữ liệu có cấu trúc schema.org (đã chống chèn mã bằng cách thoát ký tự "<") */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
