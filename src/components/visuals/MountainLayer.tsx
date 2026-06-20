"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const paths = [
  "M0,800 L0,450 Q80,380 160,420 Q240,350 320,390 Q400,300 480,360 Q560,280 640,330 Q720,260 800,310 Q880,250 960,300 Q1040,270 1120,320 Q1200,240 1280,290 Q1360,260 1440,310 L1440,800 Z",
  "M0,800 L0,500 Q100,430 200,470 Q300,400 400,450 Q500,370 600,420 Q700,340 800,400 Q900,360 1000,410 Q1100,330 1200,380 Q1300,350 1440,390 L1440,800 Z",
  "M0,800 L0,550 Q120,490 240,530 Q360,470 480,510 Q600,440 720,490 Q840,430 960,480 Q1080,420 1200,460 Q1320,410 1440,450 L1440,800 Z",
];

interface MountainLayerProps {
  color: string;
  depth: number;
  opacity?: number;
  pathIndex?: number;
}

export default function MountainLayer({
  color,
  depth,
  opacity = 1,
  pathIndex = 0,
}: MountainLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, depth * 100]);

  return (
    <motion.div
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ y, opacity }}
    >
      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path d={paths[pathIndex % paths.length]} fill={color} />
      </svg>
    </motion.div>
  );
}
