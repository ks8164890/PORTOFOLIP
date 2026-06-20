"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

function Portal() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.15;
      ref.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <mesh ref={ref} position={[0, 0, -3]}>
      <torusGeometry args={[2, 0.04, 16, 100]} />
      <meshBasicMaterial color="#00c8ff" transparent opacity={0.4} />
    </mesh>
  );
}

function SlowDriftCamera() {
  useFrame(({ camera, clock }) => {
    camera.position.x = Math.sin(clock.elapsedTime * 0.05) * 0.3;
    camera.position.y = Math.cos(clock.elapsedTime * 0.03) * 0.2;
  });
  return null;
}

export default function StarfieldScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#050510"]} />
      <Stars
        radius={50}
        depth={50}
        count={200}
        factor={4}
        fade
        speed={0.5}
      />
      <Portal />
      <SlowDriftCamera />
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.1}
          luminanceSmoothing={0.9}
          intensity={1.5}
        />
      </EffectComposer>
    </Canvas>
  );
}
