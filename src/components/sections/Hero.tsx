"use client";

import { motion } from "motion/react";
import MountainLayer from "../visuals/MountainLayer";
import GlowOrb from "../visuals/GlowOrb";
import ParticleCanvas from "../visuals/ParticleCanvas";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050510]"
    >
      <MountainLayer color="#0a1628" depth={0.3} opacity={0.6} pathIndex={0} />
      <MountainLayer color="#0c1a2e" depth={0.5} opacity={0.4} pathIndex={1} />
      <MountainLayer color="#0e2040" depth={0.8} opacity={0.3} pathIndex={2} />

      <GlowOrb color="rgba(0, 200, 255, 0.15)" size={500} top="30%" left="50%" blur={100} />
      <ParticleCanvas count={35} color="rgba(150, 220, 255," />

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
