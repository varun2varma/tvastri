"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import type { CubeSpec } from "./sceneData";
import { usePointerRef } from "./MouseInteraction";

type Props = { spec: CubeSpec; animate: boolean; register: (index: number, obj: THREE.Object3D | null) => void };

/** Glass / solid cube with cursor parallax, idle float and slow spin. */
export function TechnologyCube({ spec, animate, register }: Props) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const pointer = usePointerRef();
  const glass = spec.kind === "glass";

  useEffect(() => {
    register(spec.id + 1, group.current);
    return () => register(spec.id + 1, null);
  }, [register, spec.id]);

  useFrame((state) => {
    const g = group.current;
    if (!g || !animate) return;
    const t = state.clock.elapsedTime * spec.speed + spec.phase;
    const p = pointer.current.smooth;
    // parallax: nearer/"deeper" bodies shift more than others
    g.position.x = spec.position[0] + p.x * 0.28 * spec.depth + Math.sin(t * 0.8) * 0.05;
    g.position.y = spec.position[1] + p.y * 0.2 * spec.depth + Math.sin(t) * 0.11;
    g.position.z = spec.position[2] + Math.cos(t * 0.7) * 0.06;
    if (mesh.current) {
      mesh.current.rotation.y = spec.rotation[1] + state.clock.elapsedTime * 0.06 * spec.depth;
      mesh.current.rotation.x = spec.rotation[0] + Math.sin(t * 0.5) * 0.08;
    }
  });

  return (
    <group ref={group} position={spec.position}>
      <mesh ref={mesh} rotation={spec.rotation}>
        <boxGeometry args={[spec.size, spec.size, spec.size]} />
        {glass ? (
          <meshPhysicalMaterial color="#dbe8ff" transparent opacity={0.3} roughness={0.08} metalness={0} clearcoat={1} clearcoatRoughness={0.1} envMapIntensity={1.4} depthWrite={false} />
        ) : (
          <meshPhysicalMaterial color="#031c32" roughness={0.3} metalness={0.5} clearcoat={0.8} envMapIntensity={0.9} />
        )}
        <Edges threshold={15} color={glass ? "#3f88ff" : "#0068fd"} />
        {spec.inner && (
          <mesh scale={0.42}>
            <boxGeometry args={[spec.size, spec.size, spec.size]} />
            <meshBasicMaterial color="#0068fd" toneMapped={false} transparent opacity={0.92} />
          </mesh>
        )}
      </mesh>
    </group>
  );
}
