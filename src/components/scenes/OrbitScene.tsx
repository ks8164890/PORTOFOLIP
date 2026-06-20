"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { LINKS } from "@/lib/links";

const platforms = [
  { name: "Telegram", color: "#0088cc", href: LINKS.telegram, orbitRadius: 2.5, speed: 0.3, phase: 0 },
  { name: "Instagram", color: "#e1306c", href: LINKS.instagram, orbitRadius: 2.5, speed: 0.25, phase: (Math.PI * 2) / 3 },
  { name: "X", color: "#ffffff", href: LINKS.x, orbitRadius: 2.5, speed: 0.2, phase: (Math.PI * 4) / 3 },
];

function OrbitRing({ radius }: { radius: number }) {
  const points: [number, number, number][] = [];
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2;
    points.push([
      Math.cos(angle) * radius,
      Math.sin(angle) * radius * 0.3,
      Math.sin(angle) * radius,
    ]);
  }
  return (
    <Line points={points} color="#ffffff" lineWidth={1} transparent opacity={0.06} />
  );
}

function PlanetSphere({
  color,
  href,
  orbitRadius,
  speed,
  phase,
}: {
  color: string;
  href: string;
  orbitRadius: number;
  speed: number;
  phase: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed + phase;
    ref.current.position.x = Math.cos(t) * orbitRadius;
    ref.current.position.z = Math.sin(t) * orbitRadius;
    ref.current.position.y = Math.sin(t) * orbitRadius * 0.3;

    const targetScale = hovered ? 1.4 : 1;
    ref.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    );
  });

  return (
    <mesh
      ref={ref}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={() => window.open(href, "_blank", "noopener,noreferrer")}
    >
      <sphereGeometry args={[0.25, 32, 32]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={hovered ? 1 : 0.7}
      />
    </mesh>
  );
}

export default function OrbitScene() {
  return (
    <Canvas
      camera={{ position: [0, 2, 6], fov: 50 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#040d12"]} />
      <OrbitRing radius={2.5} />
      {platforms.map((p) => (
        <PlanetSphere key={p.name} {...p} />
      ))}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#00ddb8" transparent opacity={0.5} />
      </mesh>
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.15}
          luminanceSmoothing={0.9}
          intensity={1.2}
        />
      </EffectComposer>
    </Canvas>
  );
}
