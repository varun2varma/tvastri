"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { hero } from "@/data/site";
import type { CharacterFlightController } from "./CharacterFlightController";
import { clamp } from "./CharacterPhysics";

type Props = { flight: CharacterFlightController; low: boolean; animate: boolean };

const BLUE = new THREE.Color("#0068fd");

/** Draws one holographic label panel to a canvas texture (Inter, brand blue glass). */
function makePanelTexture(title: string, caption: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  const rr = (x: number, y: number, w: number, h: number, r: number) => {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  };
  const paint = () => {
    g.clearRect(0, 0, 512, 256);
    rr(8, 8, 496, 240, 34);
    g.fillStyle = "rgba(0,104,253,0.20)";
    g.fill();
    g.lineWidth = 3;
    g.strokeStyle = "rgba(120,178,255,0.95)";
    g.stroke();
    g.fillStyle = "#ffffff";
    g.font = '700 64px "Inter Variable", Inter, Arial, sans-serif';
    g.textBaseline = "alphabetic";
    g.fillText(title.toUpperCase(), 40, 118);
    g.fillStyle = "rgba(255,255,255,0.85)";
    g.font = '500 30px "Inter Variable", Inter, Arial, sans-serif';
    g.fillText(caption, 40, 176);
    g.strokeStyle = "#ffffff";
    g.lineWidth = 6;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(420, 190);
    g.lineTo(464, 190);
    g.moveTo(448, 174);
    g.lineTo(464, 190);
    g.lineTo(448, 206);
    g.stroke();
  };
  paint();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  // repaint once the webfont is ready
  document.fonts?.ready.then(() => {
    paint();
    tex.needsUpdate = true;
  });
  return tex;
}

/**
 * Holograms that ride with the character but LAG behind it (offset opposite the velocity),
 * plus a particle trail that stretches backward on acceleration and settles when it stops.
 */
export function HologramEffects({ flight, low, animate }: Props) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);
  const panelRefs = useRef<(THREE.Mesh | null)[]>([]);
  const cubeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const trail = useRef<THREE.LineSegments>(null);

  const panelCount = low ? 2 : 3;
  const cubeCount = low ? 3 : 6;
  const TRAIL = low ? 24 : 64;

  const panelTextures = useMemo(() => hero.labels.slice(0, panelCount).map((l) => makePanelTexture(l.title, l.caption)), [panelCount]);
  useEffect(() => () => panelTextures.forEach((t) => t.dispose()), [panelTextures]);

  // particle pool
  const pool = useMemo(
    () => Array.from({ length: TRAIL }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, max: 1 })),
    [TRAIL],
  );
  const positions = useMemo(() => new Float32Array(TRAIL * 6), [TRAIL]);
  const emit = useRef(0);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 30);
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (!g) return;
    const vel = flight.velocity;
    const speed = flight.speed;

    g.position.copy(flight.pos);
    if (rings.current && animate) {
      // rings trail behind the motion, tilt slightly into it
      rings.current.position.set(-vel.x * 0.05, -vel.y * 0.05, -vel.z * 0.05);
      rings.current.rotation.z = -clamp(vel.x * 0.03, -0.25, 0.25);
      rings.current.children.forEach((r, i) => (r.rotation.z = t * (0.35 + i * 0.25) * (i % 2 ? -1 : 1)));
    }

    panelRefs.current.forEach((m, i) => {
      if (!m) return;
      const a = (i / panelCount) * Math.PI * 2 + (animate ? t * 0.16 : 0) + 0.5;
      const lag = 0.05 + 0.025 * i;
      m.position.set(
        Math.cos(a) * 2.1 - vel.x * lag,
        0.7 + Math.sin(a * 1.4) * 0.55 - vel.y * lag,
        -0.6 + Math.sin(a) * 0.4 - vel.z * lag,
      );
      m.quaternion.copy(state.camera.quaternion);
      m.rotation.z += Math.sin(a) * 0.08;
      m.scale.setScalar(0.5 + (low ? 0.05 : 0));
    });

    cubeRefs.current.forEach((m, i) => {
      if (!m) return;
      const a = (i / cubeCount) * Math.PI * 2 + (animate ? t * 0.3 : 0);
      const lag = 0.08 + 0.02 * i;
      m.position.set(Math.cos(a) * (1.2 + (i % 3) * 0.2) - vel.x * lag, Math.sin(a * 1.3) * 0.7 + 0.2 - vel.y * lag, Math.sin(a) * 0.9 - vel.z * lag);
      m.rotation.set(t * 0.4 + i, t * 0.3, 0);
    });

    // ---- particle trail ----
    if (animate) {
      emit.current += dt * (4 + speed * 14);
      while (emit.current >= 1) {
        emit.current -= 1;
        const p = pool.find((q) => q.life <= 0);
        if (!p) break;
        p.p.set(flight.pos.x + (Math.random() - 0.5) * 0.9, flight.pos.y + (Math.random() - 0.3) * 1.0, flight.pos.z + (Math.random() - 0.5) * 0.6);
        p.v.copy(vel).multiplyScalar(-0.28).add(tmp.set((Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3, 0));
        p.max = p.life = 0.7 + Math.random() * 0.8;
      }
    }
    const stretch = 0.05 + speed * 0.05; // longer streaks the faster we go
    let o = 0;
    for (const q of pool) {
      if (q.life > 0 && animate) {
        q.life -= dt;
        q.p.addScaledVector(q.v, dt);
        q.v.multiplyScalar(1 - dt * 1.5);
      }
      const k = q.life > 0 ? q.life / q.max : 0;
      positions[o++] = q.p.x;
      positions[o++] = q.p.y;
      positions[o++] = q.p.z;
      positions[o++] = q.p.x - q.v.x * stretch * k * 3;
      positions[o++] = q.p.y - q.v.y * stretch * k * 3;
      positions[o++] = q.p.z - q.v.z * stretch * k * 3;
      if (k === 0) {
        positions[o - 3] = positions[o - 6];
        positions[o - 2] = positions[o - 5];
        positions[o - 1] = positions[o - 4];
      }
    }
    const tl = trail.current;
    if (tl) (tl.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <>
      {/* trail lives in world space (not parented to the character) so streaks are left behind */}
      <lineSegments ref={trail} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={BLUE} transparent opacity={0.75} toneMapped={false} />
      </lineSegments>

      <group ref={group}>
        <group ref={rings} position={[0, 0.25, 0]}>
          {[1.35, 1.7].map((r, i) => (
            <mesh key={r} rotation={[1.32 + i * 0.12, 0, 0]}>
              <torusGeometry args={[r, 0.012, 8, 72]} />
              <meshBasicMaterial color={BLUE} transparent opacity={0.65 - i * 0.2} toneMapped={false} />
            </mesh>
          ))}
        </group>
        {panelTextures.map((tex, i) => (
          <mesh key={i} ref={(el) => void (panelRefs.current[i] = el)}>
            <planeGeometry args={[1.5, 0.75]} />
            <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} side={THREE.DoubleSide} />
          </mesh>
        ))}
        {Array.from({ length: cubeCount }, (_, i) => (
          <mesh key={i} ref={(el) => void (cubeRefs.current[i] = el)} scale={0.11 + (i % 3) * 0.04}>
            <boxGeometry args={[1, 1, 1]} />
            <meshPhysicalMaterial color="#cfe0ff" transparent opacity={0.32} roughness={0.1} clearcoat={1} />
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(1, 1, 1)]} />
              <lineBasicMaterial color={BLUE} toneMapped={false} />
            </lineSegments>
          </mesh>
        ))}
      </group>
    </>
  );
}
