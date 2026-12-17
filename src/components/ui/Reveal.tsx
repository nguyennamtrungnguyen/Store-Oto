"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
  direction?: "up" | "left" | "right" | "scale";
}

/** Hiệu ứng xuất hiện mượt mà khi cuộn tới với độ nảy tự nhiên. */
export function Reveal({ children, className, delay = 0, as = "div", direction = "up" }: RevealProps) {
  const Comp = m[as];

  const initial =
    direction === "left"
      ? { opacity: 0, x: -20 }
      : direction === "right"
        ? { opacity: 0, x: 20 }
        : direction === "scale"
          ? { opacity: 0, scale: 0.95, y: 12 }
          : { opacity: 0, y: 18 };

  return (
    <Comp
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -24px 0px" }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Comp>
  );
}
