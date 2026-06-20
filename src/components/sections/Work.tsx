"use client";

import { motion } from "motion/react";
import MountainLayer from "../visuals/MountainLayer";
import ParticleCanvas from "../visuals/ParticleCanvas";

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

export default function Work() {
  return (
    <section
      id="work"
      className="relative min-h-screen py-32 overflow-hidden bg-[#050d18]"
    >
      <MountainLayer color="#081828" depth={0.3} opacity={0.5} pathIndex={2} />
      <MountainLayer color="#0a2038" depth={0.6} opacity={0.3} pathIndex={0} />

      {/* Glowing grid floor */}
      <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none">
        <div
          className="w-full h-full opacity-20"
          style={{
            background:
              "linear-gradient(0deg, rgba(0,200,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.08) 1px, transparent 1px)",
            backgroundSize: "80px 40px",
            maskImage: "linear-gradient(to top, black 0%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 100%)",
          }}
        />
      </div>

      <ParticleCanvas count={20} color="rgba(100, 200, 255," />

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
              <h3 className="text-white font-bold text-lg mb-4">{card.title}</h3>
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
