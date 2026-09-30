"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { usePointerRef, damp } from "./MouseInteraction";

/** Very gentle camera drift opposite the cursor for depth; fully off when `animate` is false. */
export function CameraController({ animate, base = 13.5 }: { animate: boolean; base?: number }) {
  const pointer = usePointerRef();
  const { camera } = useThree();
  useFrame((_, dt) => {
    if (!animate) return;
    const p = pointer.current.smooth;
    camera.position.x += (-p.x * 0.35 - camera.position.x) * damp(2.4, dt);
    camera.position.y += (-p.y * 0.25 - camera.position.y) * damp(2.4, dt);
    camera.position.z = base;
    camera.lookAt(0, 0, 0);
  });
  return null;
}
