import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/siteConfig";
import { faqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

interface FaqSectionProps {
  faqs: readonly FaqItem[];
  title?: string;
  eyebrow?: string;
  /** Bật/tắt chèn schema FAQPage (mặc định bật) */
  includeSchema?: boolean;
}

export function FaqSection({
  faqs,
  title = "Câu hỏi thường gặp",
  eyebrow = "Hỏi đáp nhanh",
  includeSchema = true,
}: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section
      id="hoi-dap"
      aria-labelledby="tieu-de-hoi-dap"
      className="border-b border-brand-100 bg-brand-50/45 py-12 sm:py-20"
    >
      {includeSchema && <JsonLd data={faqSchema(faqs)} />}
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
              {eyebrow}
            </p>
            <h2 id="tieu-de-hoi-dap" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
              {title}
            </h2>
          </Reveal>

          <div className="mt-6 space-y-3 sm:mt-8">
            {faqs.map((item, idx) => (
              <Reveal key={item.question} delay={idx * 0.04}>
                <details
                  open={idx === 0}
                  className="surface group overflow-hidden border-brand-100 transition duration-200 open:border-brand-400 open:shadow-card-hover"
                >
                  <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-left text-[15px] font-bold leading-snug text-ink-950 select-none transition-colors group-open:bg-brand-50/60 group-open:text-brand-700 sm:min-h-14 sm:px-5 sm:py-4 sm:text-base">
                    <span>{item.question}</span>
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-200 group-open:rotate-180 group-open:bg-brand-500 group-open:text-white">
                      <ChevronDown size={18} aria-hidden="true" />
                    </span>
                  </summary>
                  <div className="border-t border-brand-100 bg-white px-4 py-3.5 text-sm leading-relaxed text-ink-600 sm:px-5 sm:py-4 sm:text-base">
                    {item.answer}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
