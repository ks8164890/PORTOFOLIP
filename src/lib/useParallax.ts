"use client";

import { useScroll, useTransform, MotionValue } from "motion/react";
import { RefObject } from "react";

export function useParallax(
  target: RefObject<HTMLElement | null>,
  speed: number = 0.5
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });

  return useTransform(scrollYProgress, [0, 1], [0, speed * 200]);
}
