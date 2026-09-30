"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { usePointerRef } from "./MouseInteraction";

/** Sparse drifting data motes. A single Points object — motion comes from rotating the whole cloud (no per-particle CPU work). */
export function DataParticles({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const pointer = usePointerRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    let s = 7;
    const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < count; i++) {
      const u = rnd() * 2 - 1;
      const th = rnd() * Math.PI * 2;
      const r = 2.2 + rnd() * 2.2;
      const q = Math.sqrt(1 - u * u);
      arr[i * 3] = r * q * Math.cos(th) * 1.1;
      arr[i * 3 + 1] = r * u * 0.85;
      arr[i * 3 + 2] = r * q * Math.sin(th) * 0.9;
    }
    return arr;
  }, [count]);

  useFrame((state, dt) => {
    const p = ref.current;
    if (!p || !animate) return;
    p.rotation.y += dt * 0.035;
    p.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.06 - pointer.current.smooth.y * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#0068fd" size={0.045} sizeAttenuation transparent opacity={0.65} depthWrite={false} toneMapped={false} />
    </points>
  );
}
