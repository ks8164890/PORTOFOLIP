"use client";

import { useScroll, useTransform, MotionValue } from "motion/react";
import { RefObject } from "react";

export function useScrollProgress(
  target: RefObject<HTMLElement | null>
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start end", "end start"],
  });
  return scrollYProgress;
}

export function useSectionProgress(
  target: RefObject<HTMLElement | null>
): { progress: MotionValue<number>; normalized: MotionValue<number> } {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end start"],
  });

  const normalized = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return { progress: scrollYProgress, normalized };
}
