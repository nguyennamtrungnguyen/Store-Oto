"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { processSteps, siteConfig } from "@/data/siteConfig";
import { Reveal } from "@/components/ui/Reveal";
import { ZaloIcon } from "@/components/icons/BrandIcons";

/**
 * Quy trình cứu hộ 4 bước trên nền xanh nhạt - trắng,
 * tự động chuyển sáng từng bước 01 -> 04 tạo nhịp chuyển động trực quan.
 */
export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveStep((s) => (s + 1) % processSteps.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="quy-trinh"
      aria-labelledby="tieu-de-quy-trinh"
      className="border-b border-brand-100 bg-brand-50/45 py-12 sm:py-20"
    >
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
            Quy trình cứu hộ lốp
          </p>
          <h2 id="tieu-de-quy-trinh" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
            4 bước gọn gàng khi <span className="text-brand-600">xe thủng lốp trên đường</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
            Rõ ràng từ đầu: báo vị trí, thống nhất phương án và chi phí qua điện thoại trước khi xuất phát.
          </p>
        </Reveal>

        <ol className="relative mt-7 space-y-3.5 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:space-y-0 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-5 top-6 w-0.5 bg-linear-to-b from-brand-500 via-brand-300 to-brand-100 sm:hidden"
          />
          {processSteps.map((step, index) => {
            const active = index === activeStep;
            return (
              <Reveal
                key={step.title}
                as="li"
                delay={index * 0.06}
                className="relative flex items-start gap-3.5 sm:block sm:h-full"
              >
                <button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-label={`Bước ${index + 1}: ${step.title}`}
                  className={`relative z-10 inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-sm font-black transition-all duration-300 sm:hidden ${
                    active
                      ? "scale-108 bg-brand-500 text-white shadow-glow"
                      : "bg-white text-brand-600 ring-1 ring-brand-200"
                  }`}
                >
                  0{index + 1}
                </button>

                <div
                  onMouseEnter={() => setActiveStep(index)}
                  className={`surface flex h-full w-full flex-col p-4 transition-all duration-300 sm:p-6 ${
                    active
                      ? "border-brand-400 shadow-card-hover sm:-translate-y-1"
                      : "border-brand-100 hover:border-brand-300"
                  }`}
                >
                  <div className="hidden items-center justify-between sm:flex">
                    <span
                      className={`inline-flex size-11 items-center justify-center rounded-xl text-base font-black transition-colors duration-300 ${
                        active
                          ? "bg-brand-500 text-white shadow-glow"
                          : "bg-brand-50 text-brand-600 ring-1 ring-brand-200"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`h-1.5 w-10 rounded-full transition-colors duration-300 ${
                        active ? "bg-brand-500" : "bg-brand-100"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-base font-extrabold text-ink-950 sm:mt-4 sm:text-lg">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-600 sm:mt-2 sm:text-sm">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={0.1} className="mt-7 rounded-2xl bg-linear-to-r from-brand-600 via-brand-500 to-sky-600 p-5 text-white shadow-glow sm:mt-9 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
          <div>
            <p className="text-base font-extrabold sm:text-lg">Đang dừng xe bên đường QL14 hoặc quanh Cuôr Đăng?</p>
            <p className="mt-1 text-xs text-brand-100 sm:text-sm">
              Gọi thẳng để Anh Bảy nắm tình hình nhanh nhất, hoặc gửi định vị qua Zalo.
            </p>
          </div>
          <div className="mt-4 grid w-full grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:mt-0 sm:flex sm:w-auto sm:shrink-0 sm:gap-3">
            <a
              href={siteConfig.links.call}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-extrabold text-brand-600 shadow-md transition hover:-translate-y-0.5 hover:bg-brand-50 active:scale-[0.98]"
            >
              <Phone size={17} aria-hidden="true" />
              <span>Gọi {siteConfig.phone.display}</span>
            </a>
            <a
              href={siteConfig.links.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/15 px-5 text-sm font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/25 active:scale-[0.98]"
            >
              <ZaloIcon size={19} className="shrink-0 text-white [--zalo-text:#2563eb]" />
              <span>Gửi vị trí Zalo</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
