"use client";

import { Pause, Phone, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig, videos } from "@/data/siteConfig";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Trình phát 2 Video làm việc thực tế tại Cơ Sở Mâm Lốp Anh Bảy.
 * Lazy-load video bằng IntersectionObserver (không tải 22MB MP4 khi vừa mở trang),
 * tự động phát không tiếng như Reels/TikTok khi cuộn tới, có nút Bật tiếng & chọn video.
 */
export function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      vid.muted = idx === activeIndex ? muted : true;
      if (idx === activeIndex && playing) {
        vid.play().catch(() => {
          /* trình duyệt chặn tự phát khi chưa tương tác */
        });
      } else {
        vid.pause();
      }
    });
  }, [inView, activeIndex, muted, playing]);

  const selectVideo = (idx: number) => {
    if (idx === activeIndex) {
      setPlaying((p) => !p);
    } else {
      setActiveIndex(idx);
      setPlaying(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="video-thuc-te"
      aria-labelledby="tieu-de-video"
      className="border-b border-brand-100 bg-brand-50/50 py-12 sm:py-20"
    >
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase tracking-[0.15em] text-brand-600 ring-1 ring-brand-200">
              Video thực tế tại tiệm
            </p>
            <h2 id="tieu-de-video" className="mt-3 text-2xl font-extrabold tracking-tight text-ink-950 sm:text-4xl">
              Cảnh làm lốp &amp; tháo lắp <span className="text-brand-600">thực tế mỗi ngày</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600 sm:mt-3 sm:text-base">
              Quay trực tiếp tại Cơ Sở Mâm Lốp Anh Bảy (KM 19, QL14, xã Cuôr Đăng) – đầy đủ súng hơi, kích thủy lực và xe đồ nghề phục vụ nhanh gọn.
            </p>
          </Reveal>

          {/* Nút chuyển nhanh giữa 2 video trên điện thoại */}
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-brand-200 bg-white p-1 sm:hidden">
            {videos.map((v, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={v.src}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setPlaying(true);
                  }}
                  aria-pressed={active}
                  className={`inline-flex min-h-12 cursor-pointer items-center justify-center rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
                    active ? "bg-brand-500 text-white shadow-glow" : "text-brand-700"
                  }`}
                >
                  Video 0{idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid gap-6 sm:mt-10 sm:grid-cols-2 lg:gap-8">
          {videos.map((video, idx) => {
            const isActive = idx === activeIndex;
            const isPlayingThis = isActive && playing;

            return (
              <Reveal
                key={video.src}
                delay={idx * 0.08}
                className={`${isActive ? "block" : "hidden sm:block"}`}
              >
                <article
                  className={`surface flex h-full flex-col overflow-hidden p-2.5 transition duration-300 sm:p-3.5 ${
                    isActive
                      ? "border-brand-400 shadow-card-hover ring-2 ring-brand-500/20"
                      : "border-brand-100 hover:border-brand-300"
                  }`}
                >
                  <div className="relative aspect-9/14 w-full overflow-hidden rounded-2xl bg-ink-950 sm:aspect-9/13">
                    <video
                      ref={(el) => {
                        videoRefs.current[idx] = el;
                      }}
                      src={inView ? video.src : undefined}
                      poster={video.poster}
                      muted={isActive ? muted : true}
                      loop
                      playsInline
                      preload="metadata"
                      onClick={() => selectVideo(idx)}
                      className="size-full cursor-pointer object-cover"
                    />

                    {/* Nhãn trạng thái góc trái */}
                    <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md backdrop-blur-sm ${
                          isPlayingThis ? "bg-brand-500/95" : "bg-black/55"
                        }`}
                      >
                        <span
                          className={`size-2 rounded-full ${isPlayingThis ? "animate-ping bg-white" : "bg-white/70"}`}
                          aria-hidden="true"
                        />
                        {isPlayingThis ? "Đang phát" : `Video 0${idx + 1}`}
                      </span>
                    </div>

                    {/* Nút Phát/Tạm dừng & Bật/Tắt tiếng góc phải */}
                    <div className="absolute right-3 top-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => selectVideo(idx)}
                        aria-label={isPlayingThis ? "Tạm dừng video" : "Phát video"}
                        className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/92 text-ink-950 shadow-md backdrop-blur-md transition hover:bg-white active:scale-95"
                      >
                        {isPlayingThis ? (
                          <Pause size={19} aria-hidden="true" />
                        ) : (
                          <Play size={19} className="translate-x-0.5" aria-hidden="true" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          setPlaying(true);
                          setMuted((m) => (isActive ? !m : false));
                        }}
                        aria-label={isActive && !muted ? "Tắt tiếng video" : "Bật tiếng video"}
                        className={`inline-flex min-h-12 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold shadow-md backdrop-blur-md transition active:scale-95 ${
                          isActive && !muted
                            ? "bg-brand-500 text-white"
                            : "bg-white/92 text-ink-950 hover:bg-white"
                        }`}
                      >
                        {isActive && !muted ? (
                          <>
                            <Volume2 size={17} aria-hidden="true" />
                            <span>Đang bật tiếng</span>
                          </>
                        ) : (
                          <>
                            <VolumeX size={17} aria-hidden="true" />
                            <span>Bật tiếng</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3 px-1.5 pb-1 pt-3.5">
                    <div>
                      <h3 className="text-base font-extrabold text-ink-950 sm:text-lg">{video.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-600 sm:text-sm">{video.description}</p>
                    </div>

                    <a
                      href={siteConfig.links.call}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-brand-200 bg-brand-50/70 px-4 text-sm font-extrabold text-brand-700 transition hover:border-brand-500 hover:bg-brand-500 hover:text-white active:scale-[0.98]"
                    >
                      <Phone size={16} aria-hidden="true" />
                      <span>Cần làm lốp? Gọi {siteConfig.phone.display}</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
