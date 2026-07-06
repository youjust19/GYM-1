"use client";

import { MutableRefObject, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 12;

// Deterministic pseudo-random generator (mulberry32) so the scattered orb
// layout is stable across renders without relying on impure Math.random().
function seededRandom(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function Orbs({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const meshRefs = useRef<THREE.Mesh[]>([]);

  const { scattered, assembled } = useMemo(() => {
    const rand = seededRandom(42);
    const scatteredPts: THREE.Vector3[] = [];
    const assembledPts: THREE.Vector3[] = [];

    for (let i = 0; i < COUNT; i++) {
      scatteredPts.push(
        new THREE.Vector3(
          (rand() - 0.5) * 12,
          (rand() - 0.5) * 8,
          (rand() - 0.5) * 8
        )
      );

      const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.4;
      assembledPts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      );
    }

    return { scattered: scatteredPts, assembled: assembledPts };
  }, []);

  useFrame((state) => {
    const p = progressRef.current;
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const from = scattered[i];
      const to = assembled[i];
      mesh.position.lerpVectors(from, to, THREE.MathUtils.smoothstep(p, 0, 1));
      mesh.rotation.y = state.clock.elapsedTime * 0.3 + i;
    });
  });

  return (
    <>
      {Array.from({ length: COUNT }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) meshRefs.current[i] = el;
          }}
        >
          <icosahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial
            color="#39FF14"
            emissive="#39FF14"
            emissiveIntensity={0.5}
            wireframe={i % 3 === 0}
          />
        </mesh>
      ))}
    </>
  );
}

export default function EcosystemOrbs({
  progressRef,
}: {
  progressRef: MutableRefObject<number>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={40} color="#39FF14" />
      <Orbs progressRef={progressRef} />
    </Canvas>
  );
}
