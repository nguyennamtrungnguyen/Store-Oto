/* eslint-disable @next/next/no-img-element -- Static export: dùng <img srcset> với các bản WebP đã xuất sẵn nhiều kích thước */
import type { SiteImage } from "@/data/siteConfig";

interface PictureProps {
  image: SiteImage;
  /** Thuộc tính sizes cho trình duyệt chọn ảnh phù hợp, ví dụ "(min-width: 1024px) 33vw, 100vw" */
  sizes: string;
  className?: string;
  /** Ảnh LCP (ảnh đầu trang) thì đặt true để tải ngay */
  priority?: boolean;
  /** Ghi đè alt (ví dụ ảnh trang trí thì truyền "") */
  alt?: string;
}

export function Picture({ image, sizes, className, priority = false, alt }: PictureProps) {
  const srcSet = image.widths.map((w) => `${image.base}-${w}.webp ${w}w`).join(", ");
  const fallbackWidth = image.widths[Math.min(1, image.widths.length - 1)];

  return (
    <img
      src={`${image.base}-${fallbackWidth}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt ?? image.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={className}
    />
  );
}
