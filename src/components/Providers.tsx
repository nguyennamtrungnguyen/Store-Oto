"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

/**
 * LazyMotion + domAnimation: nạp gọn bộ máy animation mượt 60fps.
 * Không khóa cứng reducedMotion="user" để trên Windows tắt hiệu ứng hệ thống
 * các slider tự động và hiệu ứng giao diện vẫn chạy mượt mà (các slider đều có nút điều khiển chủ động).
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="never">{children}</MotionConfig>
    </LazyMotion>
  );
}
