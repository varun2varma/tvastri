"use client";

import { useEffect, useMemo, useState } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { makeHandle, type ChainHandle } from "./CharacterPhysics";

/**
 * What the physics systems drive. Both the procedural stand-in and a real GLB expose the same handles.
 *
 * GLB bone naming convention (see public/models/README.md):
 *   Head                       – head bone/node
 *   Hair_<group>_0 / _1 / _2   – hair chain root / mid / tip   (any number of <group>s; segments nested root→tip)
 *   Jacket_Hem_<n>_0 / _1      – jacket hem chain
 *   Backpack                   – backpack pivot (optional)
 *   Arm_L / Arm_R              – arm pivots (optional)
 */
export interface CharacterHandles {
  root: THREE.Object3D;
  head: THREE.Object3D;
  hair: ChainHandle[];
  hem: ChainHandle[];
  backpack: ChainHandle | null;
  armL: THREE.Object3D | null;
  armR: THREE.Object3D | null;
}

/* ------------------------------------------------------------------ */
/* Procedural stand-in                                                  */
/* ------------------------------------------------------------------ */
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const std = (color: string, roughness = 0.65, metalness = 0, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });

const M = {
  skin: std("#b97a55", 0.62),
  skinDark: std("#a06544", 0.7),
  hair: std("#1b120e", 0.42, 0.05),
  jacket: std("#0c2a48", 0.8),
  navy: std("#031c32", 0.75),
  shirt: std("#ffffff", 0.85),
  pants: std("#101a26", 0.85),
  sneaker: std("#f4f7fb", 0.5),
  blue: std("#0068fd", 0.4),
  laptop: std("#b8c2cf", 0.35, 0.75),
  dark: std("#0a0f16", 0.5, 0.3),
  pack: std("#26364a", 0.85),
  eye: std("#0a0605", 0.3),
  beard: std("#3a2820", 0.9, 0, { transparent: true, opacity: 0.55 }),
};

function capsuleBetween(a: THREE.Vector3, b: THREE.Vector3, radius: number, mat: THREE.Material) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = Math.max(dir.length() - radius * 2, 0.001);
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, len, 6, 14), mat);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}
const sphere = (r: number, mat: THREE.Material, sx = 1, sy = 1, sz = 1) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat);
  m.scale.set(sx, sy, sz);
  return m;
};
const box = (w: number, h: number, d: number, mat: THREE.Material) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
const at = <T extends THREE.Object3D>(o: T, x: number, y: number, z: number) => (o.position.set(x, y, z), o);

interface HairSpec {
  angle: number; // around Y; 0 = front, π = back
  height: number;
  radius: number;
  len: [number, number, number];
  tilt: number; // outward volume tilt (rad)
  thick: number;
  subs: number;
}

/** Long, voluminous, WAVY (not curly) hair — a fan of locks around the back/sides of the head. */
function hairSpecs(low: boolean): HairSpec[] {
  const back: HairSpec[] = [
    { angle: Math.PI - 0.55, height: 0.1, radius: 0.15, len: [0.2, 0.19, 0.17], tilt: 0.22, thick: 1, subs: 3 },
    { angle: Math.PI - 0.18, height: 0.08, radius: 0.16, len: [0.22, 0.2, 0.18], tilt: 0.12, thick: 1.1, subs: 3 },
    { angle: Math.PI + 0.18, height: 0.08, radius: 0.16, len: [0.22, 0.2, 0.18], tilt: 0.12, thick: 1.1, subs: 3 },
    { angle: Math.PI + 0.55, height: 0.1, radius: 0.15, len: [0.2, 0.19, 0.17], tilt: 0.22, thick: 1, subs: 3 },
    { angle: Math.PI, height: 0.19, radius: 0.12, len: [0.2, 0.2, 0.18], tilt: 0.34, thick: 1.2, subs: 3 },
  ];
  if (low) return back;
  return [
    ...back,
    { angle: 1.35, height: 0.1, radius: 0.165, len: [0.15, 0.13, 0.11], tilt: 0.3, thick: 0.9, subs: 2 },
    { angle: -1.35, height: 0.1, radius: 0.165, len: [0.15, 0.13, 0.11], tilt: 0.3, thick: 0.9, subs: 2 },
    { angle: 2.25, height: 0.12, radius: 0.155, len: [0.19, 0.17, 0.14], tilt: 0.28, thick: 0.95, subs: 2 },
    { angle: -2.25, height: 0.12, radius: 0.155, len: [0.19, 0.17, 0.14], tilt: 0.28, thick: 0.95, subs: 2 },
    { angle: 0.6, height: 0.2, radius: 0.13, len: [0.12, 0.1, 0.08], tilt: 0.55, thick: 0.85, subs: 2 },
    { angle: -0.6, height: 0.2, radius: 0.13, len: [0.12, 0.1, 0.08], tilt: 0.55, thick: 0.85, subs: 2 },
  ];
}

/** A wavy lock segment: gentle S-curve that starts and ends on the chain axis so segments join seamlessly. */
function wavySegmentGeometry(length: number, radius: number, amp: number, phase: number) {
  const pts: THREE.Vector3[] = [];
  const N = 8;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const x = amp * (Math.sin(Math.PI * 2 * t + phase) - Math.sin(phase));
    const z = amp * 0.7 * (Math.cos(Math.PI * 2 * t + phase * 1.3) - Math.cos(phase * 1.3));
    pts.push(V(x, -length * t, z));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, radius, 6, false);
}

function buildProcedural(low: boolean, symbol: THREE.Texture): CharacterHandles {
  const root = new THREE.Group();
  root.name = "Character";

  /* ---- torso + jacket + shirt ---- */
  const torso = capsuleBetween(V(0, 0.06, 0), V(0, 0.58, 0), 0.27, M.jacket);
  torso.scale.set(1.05, 1, 0.8);
  root.add(torso);
  const shirt = at(box(0.25, 0.46, 0.05, M.shirt), 0, 0.4, 0.225);
  root.add(shirt);
  // TVASTRI symbol on the T-shirt — the original artwork, flat and unmodified.
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.19 / (1352 / 928)), new THREE.MeshBasicMaterial({ map: symbol, transparent: true, toneMapped: false }));
  logo.position.set(0, 0.45, 0.252);
  root.add(logo);
  root.add(at(box(0.13, 0.5, 0.07, M.jacket), -0.2, 0.36, 0.2));
  root.add(at(box(0.13, 0.5, 0.07, M.jacket), 0.2, 0.36, 0.2));
  root.add(at(capsuleBetween(V(0, 0.64, 0), V(0, 0.84, 0), 0.075, M.skin), 0, 0, 0));

  /* ---- head ---- */
  const head = new THREE.Group();
  head.name = "Head";
  head.position.set(0, 0.99, 0.02);
  root.add(head);
  head.add(sphere(1, M.skin, 0.165, 0.215, 0.185));
  head.add(at(sphere(1, M.beard, 0.15, 0.11, 0.16), 0, -0.095, 0.035));
  head.add(at(sphere(0.04, M.skin, 0.5, 1, 0.9), 0.168, 0, -0.005));
  head.add(at(sphere(0.04, M.skin, 0.5, 1, 0.9), -0.168, 0, -0.005));
  head.add(at(sphere(0.022, M.eye), 0.062, 0.03, 0.172));
  head.add(at(sphere(0.022, M.eye), -0.062, 0.03, 0.172));
  head.add(at(box(0.06, 0.012, 0.01, M.hair), 0.062, 0.078, 0.176));
  head.add(at(box(0.06, 0.012, 0.01, M.hair), -0.062, 0.078, 0.176));
  head.add(at(sphere(0.03, M.skinDark, 1, 1, 0.9), 0, -0.012, 0.19));
  head.add(at(box(0.055, 0.01, 0.01, std("#5a2b22")), 0, -0.078, 0.176));
  // scalp cap + fringe volume (static — the moving hair is the chains below)
  const cap = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.4), M.hair);
  cap.scale.set(0.185, 0.235, 0.205);
  cap.position.set(0, 0.012, -0.012);
  head.add(cap);
  for (const [x, y, z, s] of [[0.07, 0.19, 0.11, 0.07], [-0.06, 0.2, 0.12, 0.075], [0, 0.22, 0.08, 0.08], [0.13, 0.15, 0.06, 0.06], [-0.13, 0.15, 0.06, 0.06]] as const)
    head.add(at(sphere(s, M.hair, 1.1, 0.8, 1), x, y, z));

  /* ---- hair chains: Head → HairRoot → HairMid → HairTip ---- */
  const hair: ChainHandle[] = [];
  hairSpecs(low).forEach((sp, gi) => {
    const rootObj = new THREE.Group();
    rootObj.name = `Hair_${gi}_0`;
    rootObj.position.set(Math.sin(sp.angle) * sp.radius, sp.height, Math.cos(sp.angle) * sp.radius);
    // rest pose: hangs down with an outward volume tilt
    rootObj.rotation.set(-sp.tilt * Math.cos(sp.angle), 0, sp.tilt * Math.sin(sp.angle));
    head.add(rootObj);
    const objs: THREE.Object3D[] = [rootObj];
    let parent: THREE.Object3D = rootObj;
    const radii = [0.05, 0.043, 0.034];
    sp.len.forEach((len, si) => {
      if (si > 0) {
        const seg = new THREE.Group();
        seg.name = `Hair_${gi}_${si}`;
        seg.position.set(0, -sp.len[si - 1], 0);
        parent.add(seg);
        objs.push(seg);
        parent = seg;
      }
      for (let k = 0; k < sp.subs; k++) {
        const off = (k - (sp.subs - 1) / 2) * 0.04;
        const mesh = new THREE.Mesh(wavySegmentGeometry(len, radii[si] * sp.thick * (k === 1 ? 1.1 : 0.85), 0.013, gi * 1.7 + k * 2.1 + si * 0.4), M.hair);
        mesh.position.set(off, 0, Math.abs(off) * 0.4);
        parent.add(mesh);
      }
    });
    hair.push(makeHandle(objs, Math.sin(sp.angle * 0.5 + 0.2 * gi) * (gi % 2 ? 1 : -1) * 0.9, gi * 1.3, 0, [Math.sin(sp.angle), Math.cos(sp.angle)]));
  });

  /* ---- arms (right = pointing up, left = holding laptop) ---- */
  const sleeve = (a: THREE.Vector3, b: THREE.Vector3, r: number, g: THREE.Group, p: THREE.Vector3) =>
    g.add(capsuleBetween(a.clone().sub(p), b.clone().sub(p), r, M.jacket));
  const shR = V(-0.34, 0.58, 0);
  const armR = new THREE.Group();
  armR.name = "Arm_R";
  armR.position.copy(shR);
  root.add(armR);
  const eR = V(-0.6, 0.84, 0.22);
  const wR = V(-0.78, 1.22, 0.3);
  sleeve(shR, eR, 0.105, armR, shR);
  sleeve(eR, wR, 0.09, armR, shR);
  armR.add(at(sphere(0.07, M.skin), wR.x - shR.x, wR.y - shR.y + 0.04, wR.z - shR.z));
  armR.add(capsuleBetween(V(wR.x - shR.x, wR.y - shR.y + 0.06, wR.z - shR.z), V(wR.x - shR.x + 0.01, wR.y - shR.y + 0.27, wR.z - shR.z), 0.02, M.skin));

  const shL = V(0.34, 0.58, 0);
  const armL = new THREE.Group();
  armL.name = "Arm_L";
  armL.position.copy(shL);
  root.add(armL);
  const eL = V(0.42, 0.26, 0.2);
  const wL = V(0.16, 0.18, 0.52);
  sleeve(shL, eL, 0.105, armL, shL);
  sleeve(eL, wL, 0.09, armL, shL);
  armL.add(at(sphere(0.07, M.skin), wL.x - shL.x, wL.y - shL.y, wL.z - shL.z + 0.03));
  // smartwatch
  const watch = new THREE.Group();
  watch.add(box(0.09, 0.02, 0.09, M.dark));
  watch.add(at(box(0.07, 0.005, 0.07, M.blue), 0, 0.012, 0));
  watch.position.set(wL.x - shL.x - 0.01, wL.y - shL.y + 0.07, wL.z - shL.z - 0.06);
  armL.add(watch);
  // laptop — rigidly parented to the hand
  const laptop = new THREE.Group();
  laptop.add(at(box(0.5, 0.025, 0.34, M.laptop), 0, 0, 0));
  const lid = at(box(0.5, 0.33, 0.018, M.laptop), 0, 0.165, -0.17);
  lid.rotation.x = -0.28;
  laptop.add(lid);
  const plate = at(box(0.13, 0.1, 0.004, M.shirt), 0, 0.19, -0.19);
  plate.rotation.x = -0.28;
  laptop.add(plate);
  const lLogo = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1 / (1352 / 928)), new THREE.MeshBasicMaterial({ map: symbol, transparent: true, toneMapped: false }));
  lLogo.position.set(0, 0.19, -0.196);
  lLogo.rotation.set(-0.28, Math.PI, 0);
  laptop.add(lLogo);
  laptop.position.set(wL.x - shL.x - 0.02, wL.y - shL.y + 0.09, wL.z - shL.z + 0.02);
  armL.add(laptop);

  /* ---- legs (cross-legged) + sneakers ---- */
  root.add(capsuleBetween(V(-0.16, 0, 0.02), V(-0.52, -0.03, 0.42), 0.135, M.pants));
  root.add(capsuleBetween(V(0.16, 0, 0.02), V(0.52, -0.03, 0.42), 0.135, M.pants));
  root.add(capsuleBetween(V(-0.52, -0.03, 0.42), V(-0.1, -0.1, 0.68), 0.105, M.pants));
  root.add(capsuleBetween(V(0.52, -0.03, 0.42), V(0.1, -0.1, 0.68), 0.105, M.pants));
  for (const s of [-1, 1]) {
    const shoe = new THREE.Group();
    shoe.add(at(box(0.14, 0.1, 0.27, M.sneaker), 0, 0, 0));
    shoe.add(at(box(0.145, 0.03, 0.29, std("#dfe6ee")), 0, -0.055, 0));
    shoe.add(at(box(0.148, 0.045, 0.1, M.blue), 0, 0.01, 0.06));
    shoe.position.set(s * 0.08, -0.12, 0.76);
    shoe.rotation.y = -s * 0.5;
    root.add(shoe);
  }

  /* ---- backpack (pivot at the top so it swings like a pendulum) ---- */
  const packPivot = new THREE.Group();
  packPivot.name = "Backpack";
  packPivot.position.set(0, 0.66, -0.26);
  const packBody = at(box(0.36, 0.5, 0.17, M.pack), 0, -0.26, -0.06);
  packPivot.add(packBody);
  packPivot.add(at(box(0.22, 0.2, 0.03, M.navy), 0, -0.3, -0.16));
  packPivot.add(at(box(0.04, 0.4, 0.02, M.blue), 0.12, -0.24, -0.16));
  root.add(packPivot);

  /* ---- jacket hem panels (2-segment chains) ---- */
  const hem: ChainHandle[] = [];
  const hemCount = low ? 4 : 6;
  for (let i = 0; i < hemCount; i++) {
    const a = (i / hemCount) * Math.PI * 2 + 0.4;
    const s0 = new THREE.Group();
    s0.name = `Jacket_Hem_${i}_0`;
    s0.position.set(Math.sin(a) * 0.29 * 1.05, 0.1, Math.cos(a) * 0.29 * 0.8);
    s0.rotation.y = a;
    const p0 = at(box(0.17, 0.12, 0.035, M.jacket), 0, -0.06, 0);
    s0.add(p0);
    const s1 = new THREE.Group();
    s1.name = `Jacket_Hem_${i}_1`;
    s1.position.set(0, -0.12, 0);
    s1.add(at(box(0.16, 0.1, 0.03, M.jacket), 0, -0.05, 0));
    s0.add(s1);
    root.add(s0);
    hem.push(makeHandle([s0, s1], Math.sin(a), i, a));
  }

  return { root, head, hair, hem, backpack: makeHandle([packPivot]), armL, armR };
}

/* ------------------------------------------------------------------ */
/* GLB path                                                             */
/* ------------------------------------------------------------------ */
export const GLB_URL = "/models/tvastri-character.glb";

function handlesFromGLB(scene: THREE.Object3D): CharacterHandles {
  const byName = new Map<string, THREE.Object3D>();
  scene.traverse((o) => o.name && byName.set(o.name, o));
  const chain = (prefix: string, max: number) => {
    const objs: THREE.Object3D[] = [];
    for (let i = 0; i < max; i++) {
      const o = byName.get(`${prefix}_${i}`);
      if (!o) break;
      objs.push(o);
    }
    return objs;
  };
  const hair: ChainHandle[] = [];
  const groups = new Set<string>();
  byName.forEach((_, n) => {
    const m = /^Hair_(.+)_0$/.exec(n);
    if (m) groups.add(m[1]);
  });
  [...groups].forEach((g, i, arr) => {
    const objs = chain(`Hair_${g}`, 6);
    if (objs.length) hair.push(makeHandle(objs, arr.length > 1 ? (i / (arr.length - 1)) * 2 - 1 : 0, i * 1.3));
  });
  const hem: ChainHandle[] = [];
  for (let n = 0; n < 16; n++) {
    const objs = chain(`Jacket_Hem_${n}`, 4);
    if (objs.length) hem.push(makeHandle(objs, Math.sin(n), n));
  }
  const pack = byName.get("Backpack");
  return {
    root: scene,
    head: byName.get("Head") ?? scene,
    hair,
    hem,
    backpack: pack ? makeHandle([pack]) : null,
    armL: byName.get("Arm_L") ?? null,
    armR: byName.get("Arm_R") ?? null,
  };
}

/** Probes once whether a real GLB has been dropped into /public/models. */
export function useGLBAvailable(): boolean | null {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    let alive = true;
    fetch(GLB_URL, { method: "HEAD" })
      .then((r) => alive && setOk(r.ok && !(r.headers.get("content-type") ?? "").includes("text/html")))
      .catch(() => alive && setOk(false));
    return () => {
      alive = false;
    };
  }, []);
  return ok;
}

type ModelProps = { low: boolean; onReady: (h: CharacterHandles) => void };

function GLBModel({ onReady }: ModelProps) {
  const gltf = useGLTF(GLB_URL);
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  useEffect(() => onReady(handlesFromGLB(scene)), [scene, onReady]);
  return <primitive object={scene} />;
}

function ProceduralModel({ low, onReady }: ModelProps) {
  const symbol = useMemo(() => {
    const t = new THREE.TextureLoader().load("/brand/tvastri-symbol.png");
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, []);
  const built = useMemo(() => buildProcedural(low, symbol), [low, symbol]);
  useEffect(() => {
    onReady(built);
    return () => {
      built.root.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
      });
    };
  }, [built, onReady]);
  return <primitive object={built.root} />;
}

/**
 * CharacterModel — renders the real GLB when /public/models/tvastri-character.glb exists,
 * otherwise a procedural stand-in. Either way it reports the same rig handles to the physics.
 */
export function CharacterModel({ glb, ...props }: ModelProps & { glb: boolean }) {
  return glb ? <GLBModel {...props} /> : <ProceduralModel {...props} />;
}
