"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Stylized neon-green DNA double-helix built from instanced points.
 * Used as the cinematic, GPU-cheap "background video" replacement for
 * the Hero section (swap for a real Higgsfield cinematic video by
 * dropping /public/videos/hero.mp4 — see README).
 */
function HelixPoints() {
  const groupRef = useRef<THREE.Group>(null);

  const { strandA, strandB, rungs } = useMemo(() => {
    const count = 140;
    const radius = 1.6;
    const height = 8;
    const turns = 4;

    const a: number[] = [];
    const b: number[] = [];
    const r: number[] = [];

    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 2 * turns;
      const y = t * height - height / 2;

      const ax = Math.cos(angle) * radius;
      const az = Math.sin(angle) * radius;
      const bx = Math.cos(angle + Math.PI) * radius;
      const bz = Math.sin(angle + Math.PI) * radius;

      a.push(ax, y, az);
      b.push(bx, y, bz);

      if (i % 6 === 0) {
        r.push(ax, y, az, bx, y, bz);
      }
    }

    return {
      strandA: new Float32Array(a),
      strandB: new Float32Array(b),
      rungs: new Float32Array(r),
    };
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[strandA, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#39FF14" size={0.05} sizeAttenuation />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[strandB, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.035} sizeAttenuation transparent opacity={0.6} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[rungs, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#39FF14" transparent opacity={0.18} />
      </lineSegments>
    </group>
  );
}

export default function DNAHelix() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <HelixPoints />
    </Canvas>
  );
}
