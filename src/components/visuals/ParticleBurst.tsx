"use client";

import { useEffect, useRef } from "react";

interface ParticleBurstProps {
  trigger: boolean;
  originX: string;
  originY: string;
  accentColor: string;
  count?: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
    : [255, 255, 255];
}

export default function ParticleBurst({
  trigger,
  originX,
  originY,
  accentColor,
  count = 50,
}: ParticleBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const hasFired = useRef(false);

  useEffect(() => {
    if (
      !trigger ||
      hasFired.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    hasFired.current = true;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const cx = (parseFloat(originX) / 100) * canvas.width;
    const cy = (parseFloat(originY) / 100) * canvas.height;
    const [ar, ag, ab] = hexToRgb(accentColor);

    const particles: BurstParticle[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 4;
      const maxLife = 40 + Math.random() * 40;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1 + Math.random() * 3,
        life: 0,
        maxLife,
        color: `rgba(${ar}, ${ag}, ${ab},`,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      for (const p of particles) {
        p.life++;
        if (p.life > p.maxLife) continue;
        alive = true;

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;

        const t = p.life / p.maxLife;
        const opacity = 1 - t;
        const dist = Math.sqrt((p.x - cx) ** 2 + (p.y - cy) ** 2);
        const maxDist = canvas.width * 0.4;
        const colorMix = Math.min(dist / maxDist, 1);

        const r = Math.floor(20 * (1 - colorMix) + ar * colorMix);
        const g = Math.floor(20 * (1 - colorMix) + ag * colorMix);
        const b = Math.floor(20 * (1 - colorMix) + ab * colorMix);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - t * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`;
        ctx.fill();
      }

      if (alive) {
        animRef.current = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => cancelAnimationFrame(animRef.current);
  }, [trigger, originX, originY, accentColor, count]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
    />
  );
}
