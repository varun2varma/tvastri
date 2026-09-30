"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { NodeSpec } from "./sceneData";
import { usePointerRef } from "./MouseInteraction";

type Props = { spec: NodeSpec; index: number; animate: boolean; register: (index: number, obj: THREE.Object3D | null) => void };

/** Small illuminated node (brand blue). Drifts on its own and reacts strongest to the cursor. */
export function FloatingNode({ spec, index, animate, register }: Props) {
  const group = useRef<THREE.Group>(null);
  const pointer = usePointerRef();

  useEffect(() => {
    register(index, group.current);
    return () => register(index, null);
  }, [register, index]);

  useFrame((state) => {
    const g = group.current;
    if (!g || !animate) return;
    const t = state.clock.elapsedTime * spec.speed + spec.phase;
    const p = pointer.current.smooth;
    g.position.x = spec.position[0] + p.x * 0.34 * spec.depth + Math.sin(t * 0.9) * 0.09;
    g.position.y = spec.position[1] + p.y * 0.24 * spec.depth + Math.cos(t) * 0.13;
    g.position.z = spec.position[2] + Math.sin(t * 0.6) * 0.08;
  });

  return (
    <group ref={group} position={spec.position}>
      <mesh>
        <boxGeometry args={[spec.size * 2, spec.size * 2, spec.size * 2]} />
        <meshBasicMaterial color="#0068fd" toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[spec.size * 2.6, 12, 12]} />
        <meshBasicMaterial color="#0068fd" transparent opacity={0.1} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}
