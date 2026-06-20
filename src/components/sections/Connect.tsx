"use client";

import { motion } from "motion/react";
import { Suspense, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { LINKS } from "@/lib/links";
import PortalReveal from "@/components/visuals/PortalReveal";
import { usePortalTrigger } from "@/lib/usePortalTrigger";

const OrbitScene = dynamic(
  () => import("@/components/scenes/OrbitScene"),
  { ssr: false }
);

const socials = [
  {
    name: "Telegram",
    href: LINKS.telegram,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.28-.02-.12.03-2.02 1.28-5.69 3.77-.54.37-1.03.55-1.47.54-.48-.01-1.41-.27-2.1-.5-.85-.28-1.52-.43-1.46-.91.03-.25.38-.51 1.05-.78 4.12-1.79 6.87-2.97 8.26-3.54 3.93-1.62 4.75-1.9 5.28-1.91.12 0 .37.03.54.17.14.12.18.28.2.47-.01.06.01.24 0 .37z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: LINKS.instagram,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: LINKS.x,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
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
          "radial-gradient(ellipse at 50% 50%, #081a1f 0%, #040d12 70%)",
      }}
    />
  );
}

export default function Connect() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const { ref: portalRef, triggered } = usePortalTrigger(0.3);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  return (
    <section
      id="connect"
      className="relative min-h-screen py-32 flex items-center overflow-hidden bg-[#040d12]"
    >
      <div ref={portalRef} className="absolute inset-0">
        <PortalReveal
          trigger={triggered}
          originX="50%"
          originY="50%"
          accentColor="#14b8a6"
          duration={1000}
        >
          {reducedMotion ? (
            <GradientFallback />
          ) : (
            <Suspense fallback={<GradientFallback />}>
              <OrbitScene />
            </Suspense>
          )}
        </PortalReveal>
      </div>

      <motion.div
        className="relative z-10 max-w-3xl mx-auto px-6 text-center w-full"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.p
          variants={item}
          className="text-teal-400 text-xs font-mono tracking-[0.3em] uppercase mb-4"
        >
          Connect
        </motion.p>
        <motion.h2
          variants={item}
          className="text-3xl md:text-5xl font-bold text-white mb-16"
        >
          Let&apos;s Build Together
        </motion.h2>

        <div className="flex justify-center gap-6 flex-wrap mb-16">
          {socials.map((s, i) => (
            <motion.a
              key={i}
              variants={item}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 bg-white/[0.03] border border-white/[0.06] rounded-2xl px-10 py-8 hover:border-teal-400/30 transition-all"
            >
              <span className="text-white/40 group-hover:text-teal-400 group-hover:drop-shadow-[0_0_12px_rgba(0,200,180,0.5)] transition-all">
                {s.icon}
              </span>
              <span className="text-white/50 text-sm font-medium group-hover:text-white transition-colors">
                {s.name}
              </span>
            </motion.a>
          ))}
        </div>

        <motion.p variants={item} className="text-white/30 text-sm">
          Ready to ship something? Let&apos;s talk.
        </motion.p>
      </motion.div>
    </section>
  );
}
