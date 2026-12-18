import Link from "next/link";
import { ArrowRight, Car, CircleDot, Disc3, Gauge, Repeat, Wrench } from "lucide-react";
import { services, type Service } from "@/data/siteConfig";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";

function ServiceIcon({ icon }: { icon: Service["icon"] }) {
  const props = { size: 20, className: "text-white", "aria-hidden": true as const };
  switch (icon) {
    case "wrench":
      return <Wrench {...props} />;
    case "disc":
      return <Disc3 {...props} />;
    case "circle":
      return <CircleDot {...props} />;
    case "repeat":
      return <Repeat {...props} />;
    case "car":
      return <Car {...props} />;
    case "gauge":
      return <Gauge {...props} />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="dich-vu"
      aria-labelledby="tieu-de-dich-vu"
      className="border-b border-brand-100 bg-brand-50/45 py-12 sm:py-20"
    >
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
            Dịch vụ chính
          </p>
          <h2 id="tieu-de-dich-vu" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
            Vá lốp tận nơi &amp; <span className="text-brand-600">mâm lốp ô tô</span> tại Cuôr Đăng
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
            Nhận sửa chữa, vá lốp lưu động và cung cấp mâm, lốp, ruột cho <strong>tất cả các loại xe</strong>: từ xe con, xe du lịch, bán tải, xe khách đến xe tải nặng, xe ben và xe đầu kéo container.
          </p>
        </Reveal>

        <ul className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} as="li" delay={index * 0.06} className="flex">
              <article className="surface group relative flex w-full flex-col overflow-hidden border-brand-100 transition duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-card-hover active:scale-[0.99]">
                <div className="relative aspect-16/9 w-full overflow-hidden bg-brand-50 sm:aspect-4/3">
                  <Picture
                    image={service.image}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 inline-flex size-10 items-center justify-center rounded-xl bg-brand-500 shadow-glow transition duration-300 group-hover:scale-110 sm:size-11">
                    <ServiceIcon icon={service.icon} />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <h3 className="text-lg font-extrabold text-ink-950 transition-colors group-hover:text-brand-600">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-600 sm:mt-2">{service.short}</p>
                  <Link
                    href={service.href}
                    className="mt-3.5 inline-flex min-h-12 items-center justify-between rounded-xl border border-brand-200/80 bg-brand-50/70 px-3.5 text-sm font-bold text-brand-700 transition group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white sm:mt-4"
                  >
                    <span>Xem {service.title.toLowerCase()}</span>
                    <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
