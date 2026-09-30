"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Props = { pairs: [number, number][]; registry: React.RefObject<(THREE.Object3D | null)[]>; animate: boolean };

/** Thin connection network. One LineSegments draw call, endpoints follow the floating bodies each frame. */
export function ConnectionLines({ pairs, registry, animate }: Props) {
  const geom = useRef<THREE.BufferGeometry>(null);
  const positions = useMemo(() => new Float32Array(pairs.length * 6), [pairs.length]);

  const write = () => {
    const reg = registry.current;
    let i = 0;
    for (const [a, b] of pairs) {
      const pa = reg[a]?.position;
      const pb = reg[b]?.position;
      positions[i++] = pa?.x ?? 0;
      positions[i++] = pa?.y ?? 0;
      positions[i++] = pa?.z ?? 0;
      positions[i++] = pb?.x ?? 0;
      positions[i++] = pb?.y ?? 0;
      positions[i++] = pb?.z ?? 0;
    }
    const attr = geom.current?.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (attr) attr.needsUpdate = true;
  };

  useFrame(() => {
    if (animate || !geom.current?.userData.initialised) {
      write();
      if (geom.current) geom.current.userData.initialised = true;
    }
  });

  return (
    <lineSegments frustumCulled={false}>
      <bufferGeometry ref={geom}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#0068fd" transparent opacity={0.32} toneMapped={false} />
    </lineSegments>
  );
}
