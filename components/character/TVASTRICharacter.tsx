"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { CharacterModel, type CharacterHandles } from "./CharacterModel";
import { SpriteModel } from "./SpriteCharacter";
import { CharacterFlightController } from "./CharacterFlightController";
import { ScrollFlightController } from "./ScrollFlightController";
import { CursorFlightController } from "./CursorFlightController";
import { HairPhysics, DEFAULT_HAIR_TUNING } from "./HairPhysics";
import { ClothMotion } from "./ClothMotion";
import { HologramEffects } from "./HologramEffects";
import { desktopPlan, mobilePlan, reducedAnchor } from "./FlightPath";
import type { MotionInputs } from "./CharacterPhysics";

type Mode = "full" | "reduced";
type Props = { mode: Mode; mobile: boolean; active: boolean; glb: boolean };

declare global {
  interface Window {
    __charDebug?: Record<string, number | number[]>;
  }
}

const _target = new THREE.Vector3();
const _world = new THREE.Vector3();
const _inv = new THREE.Quaternion();
const _headLocal = new THREE.Quaternion();
const _euler = new THREE.Euler();

/**
 * Wiring:
 *   SCROLL  → position + flight direction   (ScrollFlightController → spline)
 *   CURSOR  → attitude + small offsets      (CursorFlightController)
 *   VELOCITY/ACCELERATION → secondary physics (HairPhysics, ClothMotion, HologramEffects)
 */
function Rig({ mode, mobile, glb }: { mode: Mode; mobile: boolean; glb: boolean }) {
  const reduced = mode === "reduced";
  const flight = useMemo(() => new CharacterFlightController(), []);
  const scroll = useMemo(() => new ScrollFlightController(mobile ? mobilePlan : desktopPlan), [mobile]);
  const cursor = useMemo(() => new CursorFlightController(), []);
  const holder = useRef<THREE.Group>(null);
  const handles = useRef<CharacterHandles | null>(null);
  const headRest = useRef(new THREE.Quaternion());
  const hair = useRef<HairPhysics | null>(null);
  const cloth = useRef<ClothMotion | null>(null);
  const inputs = useMemo<MotionInputs>(
    () => ({ velocity: flight.velocity, acceleration: flight.acceleration, speed: 0, frameQuat: flight.headQ, time: 0, dt: 0 }),
    [flight],
  );
  const debug = useMemo(() => typeof window !== "undefined" && window.location.search.includes("charDebug"), []);

  useEffect(() => {
    if (reduced) return;
    const offScroll = scroll.attach();
    const offCursor = mobile ? () => {} : cursor.attach();
    return () => {
      offScroll();
      offCursor();
    };
  }, [reduced, mobile, scroll, cursor]);

  const onReady = useCallback(
    (h: CharacterHandles) => {
      handles.current = h;
      headRest.current.copy(h.head.quaternion);
      // Mobile / reduced: keep DIRECTIONAL movement, just soften amplitude.
      const amp = reduced ? 0.4 : mobile ? 0.85 : 1;
      hair.current = new HairPhysics(h.hair, { ...DEFAULT_HAIR_TUNING, amplitude: amp });
      cloth.current = new ClothMotion(h.hem, h.backpack, { left: h.armL, right: h.armR });
      cloth.current.amplitude = amp;
    },
    [reduced, mobile],
  );

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 30);
    const t = state.clock.elapsedTime;
    const cam = state.camera as THREE.PerspectiveCamera;
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) * cam.position.z;
    const halfW = halfH * (state.size.width / state.size.height);

    if (reduced) {
      _target.set(reducedAnchor[0] * halfW * 0.92, reducedAnchor[1] * halfH * 0.9, reducedAnchor[2]);
      flight.place(_target);
      flight.pos.y += Math.sin(t * 0.8) * 0.03; // barely-there float
    } else {
      scroll.sample(dt, _world);
      _target.set(_world.x * halfW * 0.92, _world.y * halfH * 0.9, _world.z);
      cursor.update(dt);
      flight.update(dt, _target, cursor, scroll.scrollVelocity, t);
    }

    const holderObj = holder.current;
    if (holderObj) {
      holderObj.position.copy(flight.pos);
      if (glb) {
        holderObj.quaternion.copy(flight.bodyQ);
        holderObj.scale.setScalar(mobile ? 0.82 : 1.1);
      } else {
        // Sprite art must stay camera-facing: keep the lean (roll/pitch), only a hint of yaw.
        _euler.setFromQuaternion(flight.bodyQ, "YXZ");
        holderObj.rotation.set(_euler.x * 0.5, _euler.y * 0.15, _euler.z, "YXZ");
        holderObj.scale.setScalar(mobile ? 0.56 : 0.72);
      }
    }

    const h = handles.current;
    if (h) {
      // Head lags the body: local = body⁻¹ · head, applied on top of the head's rest pose.
      _inv.copy(flight.bodyQ).invert();
      _headLocal.copy(_inv).multiply(flight.headQ);
      h.head.quaternion.copy(headRest.current).multiply(_headLocal);
    }

    inputs.speed = flight.speed;
    inputs.time = t;
    inputs.dt = dt;
    inputs.frameQuat = flight.headQ;
    hair.current?.update(inputs);
    inputs.frameQuat = flight.bodyQ;
    cloth.current?.update(inputs);

    if (debug && hair.current) {
      const c = hair.current.chains[Math.min(1, hair.current.chains.length - 1)];
      window.__charDebug = {
        t,
        speed: flight.speed,
        vel: [flight.velocity.x, flight.velocity.y, flight.velocity.z],
        acc: [flight.acceleration.x, flight.acceleration.y, flight.acceleration.z],
        pos: [flight.pos.x, flight.pos.y],
        hairZ: c.az.map((s) => s.x),
        hairX: c.ax.map((s) => s.x),
        influence: hair.current.lastInfluence,
        scrollVel: scroll.scrollVelocity,
        headLagAngle: _headLocal.angleTo(new THREE.Quaternion()),
      };
    }
  });

  return (
    <>
      <group ref={holder}>
        {glb ? (
          <CharacterModel glb low={mobile} onReady={onReady} />
        ) : (
          <SpriteModel flight={flight} cursor={cursor} low={mobile} onReady={onReady} />
        )}
      </group>
      <HologramEffects flight={flight} low={mobile} animate={!reduced} />
    </>
  );
}

export default function TVASTRICharacter({ mode, mobile, active, glb }: Props) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 14], fov: 30, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 5, 6]} intensity={2.1} />
      <pointLight position={[-4, 2, -2]} intensity={28} distance={14} color="#0068fd" />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 4]} scale={[9, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#8ab8ff" />
      </Environment>
      <Suspense fallback={null}>
        <Rig mode={mode} mobile={mobile} glb={glb} />
      </Suspense>
    </Canvas>
  );
}
