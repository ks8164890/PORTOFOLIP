"use client";

import { motion, useInView, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import { useRef, useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import PortalReveal from "@/components/visuals/PortalReveal";
import { usePortalTrigger } from "@/lib/usePortalTrigger";

const PortalScene = dynamic(
  () => import("@/components/scenes/PortalScene"),
  { ssr: false }
);

const milestones = [
  {
    tag: "MILESTONE 01",
    date: "Oct 2022",
    title: "Entered Web3 at 15",
    desc: "Dove headfirst into crypto — learning protocols, communities, and on-chain mechanics while still in school.",
  },
  {
    tag: "MILESTONE 02",
    date: "2022",
    title: "First Payout",
    desc: "Earned from the Aptos airdrop — proof that conviction and early action pay off.",
    countUp: 2450,
  },
  {
    tag: "MILESTONE 03",
    date: "2023",
    title: "Self-Taught Builder",
    desc: "Building content creation and development skills in parallel — no classroom, just shipping.",
  },
  {
    tag: "MILESTONE 04",
    date: "Now",
    title: "Independent Builder",
    desc: "Shipping tools, apps, and sites for clients. Full-time in the space.",
  },
];

function CountUp({ target, onStart }: { target: number; onStart?: () => void }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);
  const firedRef = useRef(false);

  useEffect(() => {
    if (!inView) return;
    if (!firedRef.current && onStart) {
      firedRef.current = true;
      onStart();
    }
    const duration = 1500;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target, onStart]);

  return (
    <span ref={ref} className="text-yellow-400 font-bold">
      ${value.toLocaleString()}
    </span>
  );
}

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function GradientFallback() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, #200d40 0%, #0a0515 70%)",
      }}
    />
  );
}

export default function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { ref: portalRef, triggered: sectionTriggered } = usePortalTrigger(0.3);
  const [milestonePulse, setMilestonePulse] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const sceneProgress = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);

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
      id="journey"
      className="relative min-h-screen py-32 overflow-hidden bg-[#0a0515]"
    >
      <div ref={portalRef} className="absolute inset-0">
        <PortalReveal
          trigger={sectionTriggered}
          originX="50%"
          originY="30%"
          accentColor="#a855f7"
          duration={1000}
        >
          {reducedMotion ? (
            <GradientFallback />
          ) : (
            <Suspense fallback={<GradientFallback />}>
              <PortalScene progress={progress} />
            </Suspense>
          )}
        </PortalReveal>
      </div>

      {milestonePulse && (
        <div className="absolute inset-0 pointer-events-none z-15">
          <PortalReveal
            trigger={milestonePulse}
            originX="20%"
            originY="45%"
            accentColor="#eab308"
            duration={800}
            scale={0.4}
          >
            <div />
          </PortalReveal>
        </div>
      )}

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <motion.p
          className="text-purple-400 text-xs font-mono tracking-[0.3em] uppercase mb-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          The Journey
        </motion.p>

        <div className="space-y-20">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              variants={itemVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              className="relative pl-8 border-l border-white/10"
            >
              <div className="absolute left-0 top-1 w-2 h-2 -translate-x-[5px] rounded-full bg-purple-500 shadow-[0_0_8px_rgba(180,50,255,0.6)]" />
              <p className="text-purple-400 text-[10px] font-mono tracking-[0.3em] uppercase mb-1">
                {m.tag}
              </p>
              <p className="text-white/30 text-xs mb-2">{m.date}</p>
              <h3 className="text-white text-xl font-bold mb-2">{m.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {m.countUp ? (
                  <>
                    Earned{" "}
                    <CountUp
                      target={m.countUp}
                      onStart={() => setMilestonePulse(true)}
                    />{" "}
                    from the Aptos airdrop — proof that conviction and early
                    action pay off.
                  </>
                ) : (
                  m.desc
                )}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
