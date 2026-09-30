"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, invalidate } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import { clamp, lerp, smoothstep } from "@/lib/motion";

type Cube = {
  chaos: THREE.Vector3;
  order: THREE.Vector3;
  chaosRot: THREE.Euler;
  chaosSize: number;
  orderSize: number;
  delay: number;
  phase: number;
};

const GREY = new THREE.Color("#8fa3b8");
const BLUE = new THREE.Color("#0068fd");
const WHITE = new THREE.Color("#ffffff");
const EDGE_GREY = new THREE.Color("#5d7690");

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildCubes(cols: number, rows: number, layers: number): Cube[] {
  const r = rng(42);
  const spacing = 0.86;
  const out: Cube[] = [];
  for (let x = 0; x < cols; x++)
    for (let y = 0; y < rows; y++)
      for (let z = 0; z < layers; z++) {
        const order = new THREE.Vector3((x - (cols - 1) / 2) * spacing + 2.4, (y - (rows - 1) / 2) * spacing, (z - (layers - 1) / 2) * spacing);
        // chaos: scattered ellipsoid on the left
        const u = r() * 2 - 1;
        const th = r() * Math.PI * 2;
        const rad = Math.cbrt(r());
        const q = Math.sqrt(1 - u * u);
        const chaos = new THREE.Vector3(-2.7 + rad * q * Math.cos(th) * 2.5, rad * u * 1.9, rad * q * Math.sin(th) * 1.7);
        out.push({
          chaos,
          order,
          chaosRot: new THREE.Euler(r() * 3, r() * 3, r() * 3),
          chaosSize: 0.24 + r() * 0.5,
          orderSize: 0.5,
          // structure assembles left→right, with a little scatter
          delay: (x / Math.max(1, cols - 1)) * 0.55 + r() * 0.25,
          phase: r() * 6.28,
        });
      }
  return out;
}

const EDGE_GEO = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
const BOX_GEO = new THREE.BoxGeometry(1, 1, 1);

function Cubes({ progress, animate, dims }: { progress: MotionValue<number>; animate: boolean; dims: [number, number, number] }) {
  const cubes = useMemo(() => buildCubes(...dims), [dims]);
  const groups = useRef<(THREE.Group | null)[]>([]);
  const fills = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);
  const lines = useRef<(THREE.LineBasicMaterial | null)[]>([]);
  const stream = useRef<THREE.Points>(null);
  const STREAM_N = 120;
  const streamPos = useMemo(() => new Float32Array(STREAM_N * 3), []);
  const tmp = useMemo(() => new THREE.Color(), []);
  const root = useRef<THREE.Group>(null);

  useFrame((state) => {
    const p = progress.get();
    const t = animate ? state.clock.elapsedTime : 0;
    cubes.forEach((c, i) => {
      const g = groups.current[i];
      if (!g) return;
      // each cube's own eased transition
      const e = smoothstep((p * 1.3 + 0.42 - c.delay) / 0.4);
      g.position.lerpVectors(c.chaos, c.order, e);
      g.position.y += Math.sin(e * Math.PI) * 0.7; // physical "hop" while travelling
      g.position.y += Math.sin(t * 0.7 + c.phase) * 0.06 * (1 - e);
      g.position.x += Math.cos(t * 0.5 + c.phase) * 0.05 * (1 - e);
      g.rotation.set(c.chaosRot.x * (1 - e) + t * 0.08 * (1 - e), c.chaosRot.y * (1 - e) + t * 0.06 * (1 - e), c.chaosRot.z * (1 - e));
      g.scale.setScalar(lerp(c.chaosSize, c.orderSize, e));
      const f = fills.current[i];
      if (f) {
        tmp.copy(GREY).lerp(BLUE, e);
        f.color.copy(tmp).lerp(WHITE, 0.55);
        f.opacity = lerp(0.3, 0.38, e);
      }
      const l = lines.current[i];
      if (l) l.color.copy(EDGE_GREY).lerp(BLUE, e);
    });
    if (root.current) root.current.rotation.y = Math.sin(t * 0.15) * 0.12 - 0.08;

    // data stream between the two systems
    const s = stream.current;
    if (s) {
      const mid = clamp(1 - Math.abs(p - 0.5) * 1.3, 0.25, 1);
      for (let k = 0; k < STREAM_N; k++) {
        const f = (k / STREAM_N + t * 0.09) % 1;
        const x = lerp(-1.3, 1.3, f);
        const amp = (1 - smoothstep(f)) * 0.7 * (1 - p * 0.6);
        streamPos[k * 3] = x;
        streamPos[k * 3 + 1] = Math.sin(x * 3.2 + t * 1.6 + k * 0.3) * amp * 0.5 + Math.sin(k * 12.9898) * 0.06 * (1 - f);
        streamPos[k * 3 + 2] = Math.cos(k * 4.1 + x) * 0.12;
      }
      (s.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (s.material as THREE.PointsMaterial).opacity = 0.35 + mid * 0.5;
    }
  });

  return (
    <group ref={root}>
      {cubes.map((_, i) => (
        <group key={i} ref={(el) => void (groups.current[i] = el)}>
          <mesh geometry={BOX_GEO}>
            <meshPhysicalMaterial ref={(el) => void (fills.current[i] = el)} transparent opacity={0.3} roughness={0.1} clearcoat={1} envMapIntensity={1.3} depthWrite={false} />
          </mesh>
          <lineSegments geometry={EDGE_GEO}>
            <lineBasicMaterial ref={(el) => void (lines.current[i] = el)} transparent opacity={0.9} toneMapped={false} />
          </lineSegments>
        </group>
      ))}
      <points ref={stream} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[streamPos, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#0068fd" size={0.06} sizeAttenuation transparent opacity={0.6} depthWrite={false} toneMapped={false} />
      </points>
    </group>
  );
}

function Invalidator({ progress }: { progress: MotionValue<number> }) {
  useEffect(() => {
    invalidate();
    return progress.on("change", () => invalidate());
  }, [progress]);
  return null;
}

/**
 * Complexity → Clarity. Scroll progress (0–1) reorganises scattered glass cubes into an aligned lattice.
 * `progress` is a MotionValue read inside the render loop, so scrolling never triggers React renders.
 */
export default function ApproachScene({ progress, active, animate, mobile }: { progress: MotionValue<number>; active: boolean; animate: boolean; mobile: boolean }) {
  const dims = useMemo<[number, number, number]>(() => (mobile ? [3, 3, 2] : [4, 3, 2]), [mobile]);
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      frameloop={active ? (animate ? "always" : "demand") : "never"}
      camera={{ position: [0, 0.2, mobile ? 13 : 10.5], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 5, 4]} scale={[9, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={2} position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#9dc2ff" />
      </Environment>
      <Cubes progress={progress} animate={animate} dims={dims} />
      {!animate && <Invalidator progress={progress} />}
    </Canvas>
  );
}
