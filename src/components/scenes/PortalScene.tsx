"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

function PortalRing({ progress }: { progress: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const color = useMemo(() => new THREE.Color(), []);

  useFrame((_, delta) => {
    if (!ref.current || !glowRef.current) return;

    const speed = 0.3 + progress * 2;
    ref.current.rotation.z += delta * speed;
    ref.current.rotation.x = Math.sin(ref.current.rotation.z * 0.5) * 0.3;
    glowRef.current.rotation.z = ref.current.rotation.z;
    glowRef.current.rotation.x = ref.current.rotation.x;

    color.setHSL(0.8 - progress * 0.67, 0.8, 0.5 + progress * 0.2);

    (ref.current.material as THREE.MeshBasicMaterial).color.copy(color);
    (glowRef.current.material as THREE.MeshBasicMaterial).color.copy(color);
    (ref.current.material as THREE.MeshBasicMaterial).opacity =
      0.4 + progress * 0.6;
  });

  return (
    <>
      <mesh ref={ref} position={[0, 0, -2]}>
        <torusGeometry args={[2, 0.05, 16, 100]} />
        <meshBasicMaterial color="#8830ff" transparent opacity={0.5} />
      </mesh>
      <mesh ref={glowRef} position={[0, 0, -2]}>
        <torusGeometry args={[2, 0.2, 16, 100]} />
        <meshBasicMaterial color="#8830ff" transparent opacity={0.08} />
      </mesh>
    </>
  );
}

function ParticleBurst({ progress }: { progress: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, velocities } = useMemo(() => {
    const count = 150;
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const speed = 0.5 + Math.random() * 2;
      vel[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      vel[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed;
      vel[i * 3 + 2] = Math.cos(phi) * speed;
      pos[i * 3] = 0;
      pos[i * 3 + 1] = 0;
      pos[i * 3 + 2] = -2;
    }
    return { positions: pos, velocities: vel };
  }, []);

  useFrame(() => {
    if (!ref.current) return;
    const burstProgress = Math.max(0, (progress - 0.25) / 0.25);
    if (burstProgress <= 0) return;

    const geo = ref.current.geometry;
    const pos = geo.attributes.position.array as Float32Array;
    for (let i = 0; i < pos.length / 3; i++) {
      pos[i * 3] = velocities[i * 3] * burstProgress * 2;
      pos[i * 3 + 1] = velocities[i * 3 + 1] * burstProgress * 2;
      pos[i * 3 + 2] = -2 + velocities[i * 3 + 2] * burstProgress * 2;
    }
    geo.attributes.position.needsUpdate = true;
    (ref.current.material as THREE.PointsMaterial).opacity =
      0.8 * (1 - burstProgress * 0.6);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#ffcc00"
        size={0.04}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

function DollyCamera({ progress }: { progress: number }) {
  useFrame(({ camera }) => {
    camera.position.z = 5 - progress * 2;
  });
  return null;
}

export default function PortalScene({ progress = 0 }: { progress: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#0a0515"]} />
      <PortalRing progress={progress} />
      <ParticleBurst progress={progress} />
      <DollyCamera progress={progress} />
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.05}
          luminanceSmoothing={0.9}
          intensity={1.5 + progress * 1.5}
        />
      </EffectComposer>
    </Canvas>
  );
}
