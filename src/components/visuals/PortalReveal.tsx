"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import ParticleBurst from "./ParticleBurst";
import GlowOrb from "./GlowOrb";

interface PortalRevealProps {
  trigger: boolean;
  originX?: string;
  originY?: string;
  accentColor?: string;
  duration?: number;
  scale?: number;
  children: ReactNode;
}

const FILTER_ID_PREFIX = "portal-turb-";
let idCounter = 0;

export default function PortalReveal({
  trigger,
  originX = "50%",
  originY = "40%",
  accentColor = "#00c8ff",
  duration = 1000,
  scale = 1,
  children,
}: PortalRevealProps) {
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const hasTriggered = useRef(false);
  const filterId = useRef(`${FILTER_ID_PREFIX}${idCounter++}`);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    if (!trigger || hasTriggered.current) return;
    hasTriggered.current = true;

    if (reducedMotion) {
      const start = performance.now();
      const fadeDuration = 400;
      const tick = (now: number) => {
        const t = Math.min((now - start) / fadeDuration, 1);
        setProgress(t);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      return;
    }

    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [trigger, duration, reducedMotion]);

  const revealed = progress >= 0.99;
  const maskRadius = progress * 120 * scale;

  if (reducedMotion) {
    return (
      <div className="relative w-full h-full" style={{ opacity: progress }}>
        {children}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <svg className="absolute" width="0" height="0" aria-hidden="true">
        <defs>
          <filter id={filterId.current} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015"
              numOctaves={3}
              seed={42}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={30 * (1 - progress)}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div
        className="w-full h-full"
        style={
          revealed
            ? undefined
            : {
                maskImage: `radial-gradient(circle at ${originX} ${originY}, black ${maskRadius}%, transparent ${maskRadius + 2}%)`,
                WebkitMaskImage: `radial-gradient(circle at ${originX} ${originY}, black ${maskRadius}%, transparent ${maskRadius + 2}%)`,
                filter: progress > 0 && progress < 0.85 ? `url(#${filterId.current})` : undefined,
              }
        }
      >
        {children}
      </div>

      {!revealed && (
        <GlowOrb
          color={accentColor}
          size={60 + progress * 40}
          top={originY}
          left={originX}
          blur={40}
        />
      )}

      <ParticleBurst
        trigger={trigger}
        originX={originX}
        originY={originY}
        accentColor={accentColor}
        count={Math.floor(50 * scale)}
      />
    </div>
  );
}
