"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { makeHandle, type ChainHandle } from "./CharacterPhysics";
import type { CharacterHandles } from "./CharacterModel";
import type { CharacterFlightController } from "./CharacterFlightController";
import type { CursorFlightController } from "./CursorFlightController";

/**
 * 2.5D character built from the supplied TVASTRI turnaround art (public/character/*.webp).
 * The artwork is NOT redrawn: each view is the cut-out of the reference sheet.
 *   - Views are cross-faded by attitude (cursor + flight direction) → "turns" like a turntable.
 *   - Hair: the same bone-chain spring simulation (HairPhysics) runs on hidden chains; their angles
 *     are read back each frame and drive a vertex-shader warp of the hair region of every view.
 */

type ViewDef = { file: string; at: number; head: [number, number]; region: [number, number]; scale: number };

// `at` = facing value where this view is fully visible (-1 faces screen-left, +1 faces screen-right)
const VIEWS: ViewDef[] = [
  { file: "sideR", at: -1, head: [0.61, 0.15], region: [0.2, 0.16], scale: 1 },
  { file: "frontright", at: -0.4, head: [0.585, 0.158], region: [0.19, 0.16], scale: 1 },
  { file: "front", at: 0.25, head: [0.63, 0.144], region: [0.185, 0.17], scale: 1 },
  { file: "sideL", at: 1, head: [0.23, 0.15], region: [0.19, 0.16], scale: 1 },
];

const PX = 3.25 / 584; // world units per source pixel
const HEAD_Y = 0.85; // head anchor height above the rig origin
const HAIR_GAIN = 2.4; // 2D warp gain on the simulated chain angles
const HAIR_LEN = 0.15; // hair chain length as a fraction of plane height

const vert = /* glsl */ `
  varying vec2 vUv;
  uniform vec4 uHair[3];
  uniform vec4 uRegion; // cx, cyTop, rx, ry (uv units)
  uniform float uHeight;
  void main() {
    vUv = uv;
    vec3 p = position;
    vec2 d = vec2((uv.x - uRegion.x) / uRegion.z, ((1.0 - uv.y) - uRegion.y) / uRegion.w);
    float r = length(d);
    float w = smoothstep(0.5, 1.05, r) * (1.0 - smoothstep(1.3, 1.9, r));
    w *= mix(0.3, 1.0, smoothstep(-0.4, 0.5, -d.y)); // hair above / beside, face stays put
    float t = clamp(d.x * 0.5 + 0.5, 0.0, 1.0);
    vec4 h = mix(mix(uHair[0], uHair[1], smoothstep(0.0, 0.5, t)), uHair[2], smoothstep(0.5, 1.0, t));
    vec2 off = mix(h.xy, h.zw, w) * w;
    p.xy += off * uHeight;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;
const frag = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform float uOpacity;
  void main() {
    vec4 c = texture2D(uMap, vUv);
    float edge = smoothstep(0.0, 0.05, vUv.y) * smoothstep(0.0, 0.03, vUv.x) * smoothstep(0.0, 0.03, 1.0 - vUv.x) * smoothstep(0.0, 0.03, 1.0 - vUv.y);
    gl_FragColor = vec4(c.rgb, c.a * uOpacity * edge);
    #include <colorspace_fragment>
  }
`;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function SpriteModel({
  flight,
  cursor,
  low,
  onReady,
}: {
  flight: CharacterFlightController;
  cursor: CursorFlightController;
  low: boolean;
  onReady: (h: CharacterHandles) => void;
}) {
  const defs = VIEWS;
  const textures = useTexture(defs.map((d) => `/character/${d.file}.webp`));

  const hairUniform = useMemo(() => [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()], []);
  const hairObjs = useMemo(
    () => [0, 1, 2].map(() => [new THREE.Object3D(), new THREE.Object3D(), new THREE.Object3D()]),
    [],
  );

  const handles = useMemo<CharacterHandles>(() => {
    const hair: ChainHandle[] = [
      makeHandle(hairObjs[0], -1, 0, 0, [-1, 0]),
      makeHandle(hairObjs[1], 0, 1.3, 0, [0, -1]),
      makeHandle(hairObjs[2], 1, 2.6, 0, [1, 0]),
    ];
    const hem = [makeHandle([new THREE.Object3D(), new THREE.Object3D()], 0, 0, 0)];
    return {
      root: new THREE.Group(),
      head: new THREE.Object3D(),
      hair,
      hem,
      backpack: makeHandle([new THREE.Object3D()]),
      armL: null,
      armR: null,
    };
  }, [hairObjs]);

  useEffect(() => {
    onReady(handles);
  }, [handles, onReady]);

  const meshes = useMemo(
    () =>
      defs.map((d, i) => {
        const tex = textures[i];
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.needsUpdate = true;
        const img = tex.image as { width: number; height: number };
        const w = img.width * PX * d.scale;
        const h = img.height * PX * d.scale;
        const mat = new THREE.ShaderMaterial({
          vertexShader: vert,
          fragmentShader: frag,
          transparent: true,
          depthWrite: false,
          depthTest: false,
          toneMapped: false,
          uniforms: {
            uMap: { value: tex },
            uOpacity: { value: 0 },
            uHair: { value: hairUniform },
            uRegion: { value: new THREE.Vector4(d.head[0], d.head[1], d.region[0], d.region[1]) },
            uHeight: { value: h },
          },
        });
        const geo = new THREE.PlaneGeometry(w, h, low ? 24 : 44, low ? 24 : 44);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(-(d.head[0] - 0.5) * w, -(0.5 - d.head[1]) * h + HEAD_Y, 0);
        mesh.renderOrder = 20;
        return mesh;
      }),
    [defs, textures, hairUniform, low],
  );

  const facing = useRef(0);
  const fVel = useRef(0);
  const eul = useMemo(() => new THREE.Euler(), []);
  const group = useRef<THREE.Group>(null);

  useEffect(
    () => () => {
      meshes.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
    },
    [meshes],
  );

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 30);
    // ---- attitude: ONLY the cursor turns the character. It faces the pointer, relative to where
    // the character currently is on screen; scroll / flight never switch the view by themselves. ----
    const charNdc = flight.pos.x / (state.viewport.width / 2);
    let tf = 0.25;
    if (cursor.active) {
      const rel = (cursor.rawX - charNdc) * 1.5;
      tf = Math.abs(rel) < 0.08 ? 0.25 : THREE.MathUtils.clamp(rel, -1, 1); // small dead zone around the character
    }
    // critically damped spring → no jitter, no popping between views
    const k = 38;
    const c = 2 * Math.sqrt(k) * 0.95;
    fVel.current += (k * (tf - facing.current) - c * fVel.current) * dt;
    facing.current = THREE.MathUtils.clamp(facing.current + fVel.current * dt, -1.05, 1.05);

    const f = facing.current;
    let sum = 0;
    const wts = VIEWS.map((v, i) => {
      const prev = VIEWS[i - 1]?.at ?? -Infinity;
      const next = VIEWS[i + 1]?.at ?? Infinity;
      let w = 0;
      if (f <= v.at) w = prev === -Infinity ? 1 : smooth(prev, v.at, f);
      else w = next === Infinity ? 1 : 1 - smooth(v.at, next, f);
      // keep cross-fades short so views don't ghost for long
      w = smooth(0.0, 1.0, w);
      sum += w;
      return w;
    });
    wts.forEach((w, i) => {
      (meshes[i].material as THREE.ShaderMaterial).uniforms.uOpacity.value = sum > 0 ? w / sum : 0;
    });
    // Turn animation: while the view is changing, the whole card really rotates about Y (foreshortening
    // narrows it mid-turn, which is when the cross-fade happens), then eases back to a slight resting yaw.
    if (group.current) {
      const target = THREE.MathUtils.clamp(f * 0.22 + fVel.current * 0.2, -0.85, 0.85);
      group.current.rotation.y += (target - group.current.rotation.y) * (1 - Math.exp(-14 * dt));
    }

    // ---- hair: read simulated chain angles → warp offsets (fractions of plane height) ---
    for (let g = 0; g < 3; g++) {
      const objs = hairObjs[g];
      let cum = 0;
      let cumX = 0;
      const pts: [number, number][] = [];
      for (let s = 0; s < objs.length; s++) {
        eul.setFromQuaternion(objs[s].quaternion, "XYZ");
        cum += eul.z;
        cumX += eul.x;
        const seg = HAIR_LEN / objs.length;
        const px = (pts[s - 1]?.[0] ?? 0) + Math.sin(cum) * seg;
        const py = (pts[s - 1]?.[1] ?? 0) + (Math.cos(cum) * Math.cos(cumX) - 1) * seg;
        pts.push([px, py]);
      }
      const mid = pts[Math.floor(pts.length / 2)];
      const tip = pts[pts.length - 1];
      hairUniform[g].set(mid[0] * HAIR_GAIN, mid[1] * HAIR_GAIN, tip[0] * HAIR_GAIN, tip[1] * HAIR_GAIN);
    }
  });

  return (
    <group ref={group}>
      {meshes.map((m) => (
        <primitive key={m.uuid} object={m} />
      ))}
    </group>
  );
}
