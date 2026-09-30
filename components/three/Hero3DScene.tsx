"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, invalidate } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { buildSystem } from "./sceneData";
import { PointerProvider, usePointerRef, damp } from "./MouseInteraction";
import { CameraController } from "./CameraController";
import { TechnologyCore } from "./TechnologyCore";
import { TechnologyCube } from "./TechnologyCube";
import { FloatingNode } from "./FloatingNode";
import { ConnectionLines } from "./ConnectionLines";
import { DataParticles } from "./DataParticles";

type SceneProps = { animate: boolean; mobile: boolean };

/** Steers the whole surrounding system: targetRotation → currentRotation with damped interpolation. */
function SystemRig({ animate, mobile, children }: SceneProps & { children: React.ReactNode }) {
  const rig = useRef<THREE.Group>(null);
  const light = useRef<THREE.PointLight>(null);
  const pointer = usePointerRef();

  useFrame((state, dt) => {
    const pr = pointer.current;
    // smooth the raw pointer once per frame
    pr.smooth.x += (pr.target.x - pr.smooth.x) * damp(3.2, dt);
    pr.smooth.y += (pr.target.y - pr.smooth.y) * damp(3.2, dt);
    if (!animate) return;
    const t = state.clock.elapsedTime;
    const g = rig.current;
    if (g) {
      const targetRotationY = pr.smooth.x * 0.3 + Math.sin(t * 0.12) * 0.14;
      const targetRotationX = -pr.smooth.y * 0.2 + Math.sin(t * 0.09) * 0.05;
      g.rotation.y += (targetRotationY - g.rotation.y) * damp(2.6, dt);
      g.rotation.x += (targetRotationX - g.rotation.x) * damp(2.6, dt);
      g.rotation.y += dt * 0.012; // slow constant drift
    }
    if (light.current) {
      light.current.position.set(Math.cos(t * 0.35) * 3.2, Math.sin(t * 0.27) * 2.4, 2.6 + Math.sin(t * 0.2));
    }
  });

  return (
    <>
      <pointLight ref={light} color="#0068fd" intensity={mobile ? 18 : 26} distance={11} decay={2} />
      <group ref={rig}>{children}</group>
    </>
  );
}

function System({ animate, mobile }: SceneProps) {
  const { cubes, nodes, linePairs } = useMemo(() => (mobile ? buildSystem(13, 14) : buildSystem(22, 26)), [mobile]);
  // Registry of Object3Ds by index: 0 = core (fixed at origin), then cubes, then nodes.
  const registry = useRef<(THREE.Object3D | null)[]>([new THREE.Object3D()]);
  const register = useCallback((i: number, obj: THREE.Object3D | null) => {
    registry.current[i] = obj;
  }, []);

  return (
    <SystemRig animate={animate} mobile={mobile}>
      <ConnectionLines pairs={linePairs} registry={registry} animate={animate} />
      {cubes.map((c) => (
        <TechnologyCube key={c.id} spec={c} animate={animate} register={register} />
      ))}
      {nodes.map((n) => (
        <FloatingNode key={n.id} spec={n} index={cubes.length + 1 + n.id} animate={animate} register={register} />
      ))}
      <DataParticles count={mobile ? 90 : 240} animate={animate} />
    </SystemRig>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 6]} intensity={1.7} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={0.6} color="#9dc2ff" />
      {/* procedural studio reflections — no network HDR needed */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3.2} position={[0, 5, 4]} scale={[9, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2.2} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#8ab8ff" />
        <Lightformer form="rect" intensity={1.6} position={[6, -1, 3]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} color="#ffffff" />
      </Environment>
    </>
  );
}

function InvalidateOnce() {
  useEffect(() => {
    invalidate();
    const t = setTimeout(() => invalidate(), 250);
    return () => clearTimeout(t);
  }, []);
  return null;
}

/**
 * Hero3DScene
 * ├── Core (TechnologyCore — stable, tiny cursor response)
 * ├── FloatingNodes / TechnologyCubes (parallax)
 * ├── ConnectionNetwork (ConnectionLines)
 * ├── DataParticles
 * └── Lighting
 *
 * `active` pauses the render loop when the hero is off-screen / tab hidden.
 * `animate=false` (reduced motion) renders a single still frame.
 */
export default function Hero3DScene({ active, animate, mobile }: { active: boolean; animate: boolean; mobile: boolean }) {
  return (
    <PointerProvider enabled={animate && !mobile}>
      <Canvas
        dpr={mobile ? [1, 1.5] : [1, 1.75]}
        frameloop={active && animate ? "always" : "demand"}
        camera={{ position: [0, 0, 13.5], fov: mobile ? 34 : 30, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
        }}
        style={{ touchAction: "pan-y" }}
      >
        <Suspense fallback={null}>
          <Lighting />
          <group position={[0, 0, 0]}>
            <TechnologyCore animate={animate && active} />
            <System animate={animate && active} mobile={mobile} />
          </group>
          <CameraController animate={animate && active} />
          {!animate && <InvalidateOnce />}
        </Suspense>
      </Canvas>
    </PointerProvider>
  );
}
