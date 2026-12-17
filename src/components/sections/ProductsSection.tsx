"use client";

import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { useState } from "react";
import { products, siteConfig, type Condition } from "@/data/siteConfig";
import { Picture } from "@/components/ui/Picture";
import { ConditionBadge } from "@/components/ui/ConditionBadge";
import { Reveal } from "@/components/ui/Reveal";

type FilterValue = "all" | Condition;

const filters: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "moi", label: "Hàng Mới" },
  { value: "cu", label: "Hàng Cũ" },
];

export function ProductsSection() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const visibleProducts =
    filter === "all" ? products : products.filter((item) => item.conditions.includes(filter));

  return (
    <section
      id="san-pham"
      aria-labelledby="tieu-de-san-pham"
      className="border-b border-brand-100 bg-white py-12 sm:py-20"
    >
      <div className="container-page">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
              Sản phẩm tại tiệm
            </p>
            <h2 id="tieu-de-san-pham" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
              Mâm, lốp, ruột ô tô <span className="text-brand-600">mới và cũ</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
              Mua bán và nhận trao đổi hàng cũ. Hàng tại tiệm thay đổi theo ngày, bạn gọi hoặc nhắn thông số qua Zalo để Anh Bảy kiểm tra cỡ còn sẵn và báo giá trực tiếp.
            </p>
          </Reveal>

          {/* Thanh lọc Segmented Pill xanh - trắng */}
          <div
            role="group"
            aria-label="Lọc theo tình trạng sản phẩm"
            className="grid w-full grid-cols-3 gap-1 rounded-2xl border border-brand-200 bg-brand-50/80 p-1 md:inline-grid md:w-auto"
          >
            {filters.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilter(tab.value)}
                  aria-pressed={active}
                  className={`inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-3 text-xs font-extrabold transition duration-200 active:scale-95 sm:px-4 sm:text-sm ${
                    active
                      ? "bg-brand-500 text-white shadow-glow"
                      : "text-brand-700 hover:bg-white/70"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="mt-7 grid gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProducts.map((product) => (
              <m.li
                key={product.name}
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex"
              >
                <article className="surface group flex w-full flex-col overflow-hidden border-brand-100 p-3.5 transition duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-card-hover sm:p-0">
                  <div className="flex gap-3.5 sm:block">
                    <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-brand-50 sm:aspect-4/3 sm:size-auto sm:w-full sm:rounded-none">
                      <Picture
                        image={product.image}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 120px"
                        className="size-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="hidden sm:absolute sm:left-3 sm:top-3 sm:flex sm:flex-wrap sm:gap-1.5">
                        {product.conditions.map((cond) => (
                          <ConditionBadge key={cond} condition={cond} />
                        ))}
                      </div>
                    </div>

                    <div className="min-w-0 flex-1 sm:p-5 sm:pb-0">
                      <div className="mb-1.5 flex flex-wrap gap-1.5 sm:hidden">
                        {product.conditions.map((cond) => (
                          <ConditionBadge key={cond} condition={cond} />
                        ))}
                      </div>
                      <h3 className="text-base font-extrabold text-ink-950 sm:text-lg">{product.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-600 sm:mt-2 sm:text-sm">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-1 flex-col justify-end sm:mt-0 sm:p-5 sm:pt-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-brand-600 sm:text-xs">
                      Giá: Liên hệ báo theo cỡ &amp; tình trạng
                    </p>

                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-3">
                      <a
                        href={siteConfig.links.call}
                        className="btn-shine inline-flex min-h-12 items-center justify-center gap-1.5 rounded-xl bg-brand-500 px-3 text-sm font-bold text-white shadow-2xs transition hover:bg-brand-600 active:scale-[0.98]"
                      >
                        <Phone size={15} aria-hidden="true" />
                        <span>Hỏi giá</span>
                      </a>
                      <Link
                        href={product.href}
                        className="inline-flex min-h-12 items-center justify-center gap-1 rounded-xl border border-brand-200 bg-brand-50/60 px-3 text-sm font-bold text-brand-700 transition hover:border-brand-400 hover:bg-brand-100 active:scale-[0.98]"
                      >
                        <span>Chi tiết</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
