"use client";

import { motion } from "motion/react";
import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import PortalReveal from "@/components/visuals/PortalReveal";

const StarfieldScene = dynamic(
  () => import("@/components/scenes/StarfieldScene"),
  { ssr: false }
);

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.8 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

function GradientFallback({ bg }: { bg: string }) {
  return <div className="absolute inset-0" style={{ background: bg }} />;
}

export default function Hero() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const timer = setTimeout(() => setMounted(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050510]"
    >
      <div className="absolute inset-0">
        <PortalReveal
          trigger={mounted}
          originX="50%"
          originY="40%"
          accentColor="#00c8ff"
          duration={1200}
        >
          {reducedMotion ? (
            <GradientFallback bg="radial-gradient(ellipse at 50% 30%, #0a2040 0%, #050510 70%)" />
          ) : (
            <Suspense
              fallback={
                <GradientFallback bg="radial-gradient(ellipse at 50% 30%, #0a2040 0%, #050510 70%)" />
              }
            >
              <StarfieldScene />
            </Suspense>
          )}
        </PortalReveal>
      </div>

      <motion.div
        className="relative z-10 text-center px-6 max-w-3xl"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.p
          variants={item}
          className="text-cyan-400 text-xs font-mono tracking-[0.3em] uppercase mb-6"
        >
          Portfolio
        </motion.p>

        <motion.h1
          variants={item}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
        >
          11th dropout.
          <br />
          Crypto builder since 15.
        </motion.h1>

        <motion.p
          variants={item}
          className="text-white/50 text-lg md:text-xl mb-10"
        >
          Creating content & building tools for clients in Web3.
        </motion.p>

        <motion.a
          variants={item}
          href="#journey"
          className="inline-block text-cyan-400 border border-cyan-400/30 rounded-full px-8 py-3 text-sm tracking-wider uppercase hover:bg-cyan-400/10 transition-colors"
        >
          See the journey ↓
        </motion.a>
      </motion.div>
    </section>
  );
}
