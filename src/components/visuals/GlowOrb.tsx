"use client";

interface GlowOrbProps {
  color: string;
  size?: number;
  top?: string;
  left?: string;
  blur?: number;
}

export default function GlowOrb({
  color,
  size = 400,
  top = "20%",
  left = "50%",
  blur = 80,
}: GlowOrbProps) {
  return (
    <div
      className="absolute pointer-events-none animate-drift"
      style={{
        top,
        left,
        width: size,
        height: size,
        transform: "translate(-50%, -50%)",
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        filter: `blur(${blur}px)`,
      }}
    />
  );
}
