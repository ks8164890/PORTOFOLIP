"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { useRef, useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import PortalReveal from "@/components/visuals/PortalReveal";
import { usePortalTrigger } from "@/lib/usePortalTrigger";

const LatticeScene = dynamic(
  () => import("@/components/scenes/LatticeScene"),
  { ssr: false }
);

const cards = [
  {
    title: "Tech Stack",
    items: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Solidity", "Node.js"],
  },
  {
    title: "What I Build",
    items: ["Web3 tools & dashboards", "Portfolio & landing pages", "Automation bots", "Content systems"],
  },
  {
    title: "Proof Points",
    items: ["Multiple client projects shipped", "Active in crypto since 2022", "Self-taught full-stack dev"],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function GradientFallback() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse at 50% 60%, #081828 0%, #050d18 70%)",
      }}
    />
  );
}

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { ref: portalRef, triggered } = usePortalTrigger(0.3);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const sceneProgress = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);

  useMotionValueEvent(sceneProgress, "change", (v) => {
    setProgress(v);
  });

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative min-h-screen py-32 overflow-hidden bg-[#050d18]"
    >
      <div ref={portalRef} className="absolute inset-0">
        <PortalReveal
          trigger={triggered}
          originX="50%"
          originY="50%"
          accentColor="#06b6d4"
          duration={1000}
        >
          {reducedMotion ? (
            <GradientFallback />
          ) : (
            <Suspense fallback={<GradientFallback />}>
              <LatticeScene progress={progress} />
            </Suspense>
          )}
        </PortalReveal>
      </div>

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.p
          variants={item}
          className="text-cyan-400 text-xs font-mono tracking-[0.3em] uppercase mb-4 text-center"
        >
          Build Log
        </motion.p>
        <motion.h2
          variants={item}
          className="text-3xl md:text-5xl font-bold text-white text-center mb-16"
        >
          What I Work With
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              variants={item}
              className="group bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-6 hover:border-cyan-400/30 transition-colors"
            >
              <h3 className="text-white font-bold text-lg mb-4">
                {card.title}
              </h3>
              <ul className="space-y-2">
                {card.items.map((it, j) => (
                  <li
                    key={j}
                    className="text-white/40 text-sm flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-cyan-400/60" />
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
