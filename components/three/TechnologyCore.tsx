"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges, RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { usePointerRef, damp } from "./MouseInteraction";

const BASE_ROT = new THREE.Euler(-0.2, 0.52, 0.02);

/**
 * The stable centre of the system: a dark navy cube carrying the official TVASTRI symbol.
 * The symbol is shown flat and unlit on a clean white plate, so the artwork keeps its
 * exact proportions and brand colours (no glow, shadow, bevel or recolour).
 */
export function TechnologyCore({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pointer = usePointerRef();
  const symbol = useTexture("/brand/tvastri-symbol.png", (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
  });
  const aspect = 1352 / 928;

  useFrame((state, dt) => {
    const g = group.current;
    if (!g || !animate) return;
    const t = state.clock.elapsedTime;
    const p = pointer.current.smooth;
    // Core responds very little — the surrounding system does the moving.
    const ty = BASE_ROT.y + p.x * 0.07 + Math.sin(t * 0.18) * 0.05;
    const tx = BASE_ROT.x - p.y * 0.05 + Math.sin(t * 0.13) * 0.025;
    g.rotation.y += (ty - g.rotation.y) * damp(3, dt);
    g.rotation.x += (tx - g.rotation.x) * damp(3, dt);
    g.position.y = Math.sin(t * 0.6) * 0.06;
  });

  return (
    <group ref={group} rotation={[BASE_ROT.x, BASE_ROT.y, BASE_ROT.z]}>
      <RoundedBox args={[2, 2, 2]} radius={0.16} smoothness={5}>
        <meshPhysicalMaterial color="#031c32" roughness={0.32} metalness={0.55} clearcoat={1} clearcoatRoughness={0.25} envMapIntensity={0.9} />
        <Edges threshold={40} color="#0068fd" />
      </RoundedBox>
      {/* symbol plate — flat, unlit, true colours */}
      <group position={[0, 0, 1.012]}>
        <RoundedBox args={[1.42, 1.06, 0.02]} radius={0.05} smoothness={3}>
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </RoundedBox>
        <mesh position={[0, 0, 0.013]}>
          <planeGeometry args={[1.1, 1.1 / aspect]} />
          <meshBasicMaterial map={symbol} transparent toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
