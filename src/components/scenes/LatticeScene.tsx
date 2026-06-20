"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

function LatticeNodes({ progress }: { progress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const { finalPositions, scatteredPositions } = useMemo(() => {
    const final: [number, number, number][] = [];
    const scattered: [number, number, number][] = [];
    const gridSize = 3;
    const spacing = 1.2;

    for (let x = -gridSize; x <= gridSize; x += 2) {
      for (let y = -gridSize; y <= gridSize; y += 2) {
        for (let z = -1; z <= 1; z += 2) {
          final.push([x * spacing * 0.5, y * spacing * 0.5, z * spacing * 0.5]);
          scattered.push([
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 8 - 3,
          ]);
        }
      }
    }
    return { finalPositions: final, scatteredPositions: scattered };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.1;
  });

  const nodePositions = finalPositions.map((fp, i) => {
    const sp = scatteredPositions[i];
    return [
      sp[0] + (fp[0] - sp[0]) * progress,
      sp[1] + (fp[1] - sp[1]) * progress,
      sp[2] + (fp[2] - sp[2]) * progress,
    ] as [number, number, number];
  });

  return (
    <group ref={groupRef} position={[0, 0, -2]}>
      {nodePositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshBasicMaterial
            color="#00c8ff"
            transparent
            opacity={0.5 + progress * 0.5}
          />
        </mesh>
      ))}

      {progress > 0.2 &&
        nodePositions.map((pos, i) =>
          nodePositions.slice(i + 1).map((pos2, j) => {
            const dist = Math.sqrt(
              (pos[0] - pos2[0]) ** 2 +
                (pos[1] - pos2[1]) ** 2 +
                (pos[2] - pos2[2]) ** 2
            );
            if (dist > 2) return null;
            const lineOpacity =
              Math.max(0, (progress - 0.2) / 0.8) * (1 - dist / 2) * 0.4;
            if (lineOpacity <= 0) return null;

            return (
              <Line
                key={`${i}-${j}`}
                points={[pos, pos2]}
                color="#00c8ff"
                lineWidth={1}
                transparent
                opacity={lineOpacity}
              />
            );
          })
        )}
    </group>
  );
}

export default function LatticeScene({ progress = 0 }: { progress: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#050d18"]} />
      <LatticeNodes progress={progress} />
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          intensity={1.2}
        />
      </EffectComposer>
    </Canvas>
  );
}
