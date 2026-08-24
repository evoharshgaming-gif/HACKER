import { useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { story, seg, lerp } from '../lib/story';
import {
  BallPen, GelPen, FountainPen, Pencil, Marker, Highlighter,
  Eraser, Sharpener, Ruler, Calculator, StudioEnv,
} from './models';

type V3 = [number, number, number];

interface ObjConfig {
  kind: string;
  color?: string;
  base: V3;        // art-directed home position
  rot: V3;         // resting rotation
  scale: number;
  lineup: V3;      // studio lineup position (stage 5)
  ring: V3;        // outer wreath position (stage 6)
  floatSpeed?: number;
  spin?: number;
}

const OBJECTS: ObjConfig[] = [
  { kind: 'ballpen',     color: '#1d4ed8', base: [-2.7, 0.55, -0.6],  rot: [0.3, 0, -0.9],  scale: 1,    lineup: [-3.1, 0, 0],   ring: [-5.2, 1.6, -2.4], spin: 0.15 },
  { kind: 'fountain',    color: '#191713', base: [2.75, 0.95, -0.4],  rot: [0.15, 0, 0.85], scale: 1,    lineup: [3.1, 0, 0],    ring: [5.2, 1.8, -2.2],  spin: -0.12 },
  { kind: 'gelpen',      color: '#e25822', base: [-3.3, -0.95, -1.1], rot: [0.2, 0.4, -1.1],scale: 1,    lineup: [-2.2, 0, 0.2], ring: [-4.6, -1.9, -1.6],spin: 0.1 },
  { kind: 'pencil',      color: '#f2b90d', base: [2.7, -1.25, 0.3],   rot: [0.1, 0, 1.05],  scale: 1,    lineup: [-1.35, 0, 0],  ring: [4.9, -1.7, -2.0], spin: -0.14 },
  { kind: 'marker',      color: '#0ea5e9', base: [-2.9, 1.65, -1.5],  rot: [0.1, 0, -0.6],  scale: 1,    lineup: [2.2, 0, 0.2],  ring: [-4.9, 2.4, -3.0], spin: 0.08 },
  { kind: 'highlighter', color: '#f9a8d4', base: [3.2, 1.75, -0.9],   rot: [0.15, 0, 0.7],  scale: 1,    lineup: [1.35, 0, 0],   ring: [5.4, 2.3, -2.8],  spin: -0.1 },
  { kind: 'eraser',      color: '',        base: [-1.55, -1.75, -0.3],rot: [0, 0.4, 0.1],   scale: 1.05, lineup: [-0.45, 0, 0.3],ring: [-3.2, -2.3, -0.8],spin: 0.05 },
  { kind: 'sharpener',   color: '',        base: [1.6, -1.85, -0.7],  rot: [0.1, -0.4, 0],  scale: 1.1,  lineup: [0.45, 0, 0.3], ring: [3.1, -2.4, -1.0], spin: 0.06 },
  { kind: 'ruler',       color: '',        base: [-0.2, -2.05, -1.9], rot: [0, 0.35, 0.12], scale: 1,    lineup: [0, 0.02, -0.6],ring: [0, -2.7, -3.2],   spin: 0.04 },
  { kind: 'calculator',  color: '',        base: [-3.6, 0.3, -2.4],   rot: [0.5, 0.5, 0],   scale: 0.95, lineup: [0, 0.05, -1.8],ring: [-5.6, 0.1, -3.6], spin: 0.05 },
  { kind: 'pencil2',     color: '#dc2626', base: [1.5, 2.0, -2.0],    rot: [0.2, 0, 0.95],  scale: 1,    lineup: [-1.0, 0, -1.2],ring: [4.2, 2.7, -3.4],  spin: 0.12 },
  { kind: 'gelpen2',     color: '#16a34a', base: [-1.7, 2.1, -2.6],   rot: [0.25, 0, -0.8], scale: 1,    lineup: [1.0, 0, -1.2], ring: [-4.0, 2.8, -3.6], spin: -0.08 },
];

function buildModel(cfg: ObjConfig): ReactNode {
  switch (cfg.kind) {
    case 'ballpen': return <BallPen color={cfg.color} />;
    case 'gelpen':
    case 'gelpen2': return <GelPen color={cfg.color} />;
    case 'fountain': return <FountainPen color={cfg.color} />;
    case 'pencil':
    case 'pencil2': return <Pencil color={cfg.color} />;
    case 'marker': return <Marker color={cfg.color} />;
    case 'highlighter': return <Highlighter color={cfg.color} />;
    case 'eraser': return <Eraser />;
    case 'sharpener': return <Sharpener />;
    case 'ruler': return <Ruler length={2.1} rotation={[Math.PI / 2, 0, 0]} />;
    case 'calculator': return <Calculator />;
    default: return null;
  }
}

function FlyingObject({ cfg, index }: { cfg: ObjConfig; index: number }) {
  const group = useRef<THREE.Group>(null!);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const baseRot = useMemo(() => new THREE.Euler(...cfg.rot), [cfg]);
  const dir = useMemo(() => {
    const v = new THREE.Vector3(cfg.base[0], cfg.base[1], 0).normalize();
    if (v.lengthSq() < 0.01) v.set(0, 1, 0);
    return v;
  }, [cfg]);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const p = story.progress;
    const s2 = seg(p, 0.15, 0.32);   // part to the sides
    const s5 = seg(p, 0.6, 0.75);    // studio lineup
    const s6 = seg(p, 0.78, 0.92);   // wreath out
    const s7 = seg(p, 0.93, 1.0);    // dissolve

    // position: base → spread → lineup → ring
    tmp.set(cfg.base[0], cfg.base[1], cfg.base[2]);
    tmp.x += dir.x * s2 * 1.7;
    tmp.y += dir.y * s2 * 0.9;
    tmp.z += s2 * 1.4;
    tmp.lerp(new THREE.Vector3(...cfg.lineup), s5);
    tmp.lerp(new THREE.Vector3(...cfg.ring), s6);
    g.position.lerp(tmp, 1 - Math.pow(0.0001, dt));

    // rotation: resting + gentle spin, settles toward camera-facing in lineup
    const t = state.clock.elapsedTime;
    const targetRot = new THREE.Euler(
      baseRot.x * (1 - s5) + 0.12 * s5 + Math.sin(t * 0.4 + index) * 0.08,
      baseRot.y * (1 - s5) + t * cfg.spin! * 0.6 + s5 * 0.25,
      baseRot.z * (1 - s5) + Math.cos(t * 0.33 + index * 2) * 0.06,
    );
    g.rotation.x = lerp(g.rotation.x, targetRot.x, 1 - Math.pow(0.001, dt));
    g.rotation.y = lerp(g.rotation.y, targetRot.y, 1 - Math.pow(0.001, dt));
    g.rotation.z = lerp(g.rotation.z, targetRot.z, 1 - Math.pow(0.001, dt));

    // scale
    g.scale.setScalar(Math.max(0.0001, cfg.scale * (1 - s7)));
  });

  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={1.1} floatingRange={[-0.12, 0.12]}>
      <group ref={group}>{buildModel(cfg)}</group>
    </Float>
  );
}

/** The hero notebook: stage 2 → rotates in, stage 3 → opens, stage 4 → showcase turntable */
function HeroNotebook() {
  const group = useRef<THREE.Group>(null!);
  const nb = useRef<THREE.Group>(null!);
  const openRef = useRef(0);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const p = story.progress;
    const s2 = seg(p, 0.14, 0.3);
    const s3 = seg(p, 0.32, 0.47);
    const s4 = seg(p, 0.5, 0.62);
    const s6 = seg(p, 0.78, 0.92);
    const s7 = seg(p, 0.93, 1.0);
    const k = 1 - Math.pow(0.0001, dt);

    // positions
    const start = new THREE.Vector3(0.5, 0.35, -3.4);
    const center = new THREE.Vector3(0, 0.05, -0.2);
    const showcase = new THREE.Vector3(2.05, -0.15, 0.9);
    const ring = new THREE.Vector3(5.6, 0.4, -3.6);
    const pos = start.clone().lerp(center, s2).lerp(showcase, s4).lerp(ring, s6);
    g.position.lerp(pos, k);

    // rotation: tilt toward camera, then turntable during showcase
    const t = state.clock.elapsedTime;
    g.rotation.x = lerp(g.rotation.x, 0.55 * (1 - s2) + 0.12 * s2 + 0.32 * s4, k);
    g.rotation.y = lerp(g.rotation.y, 0.8 * (1 - s2) + t * 0.45 * s4 * (1 - s6), k);
    g.rotation.z = lerp(g.rotation.z, 0.18 * (1 - s2), k);

    // open during stage 3, close as it becomes a product showcase
    const targetOpen = s3 * (1 - seg(p, 0.48, 0.56));
    openRef.current = lerp(openRef.current, targetOpen, k);

    const grow = 0.72 + 0.5 * s2 - 0.28 * s4;
    g.scale.setScalar(Math.max(0.0001, grow * (1 - s7)));

    if (nb.current) {
      nb.current.userData.setOpen?.(openRef.current);
    }
  });

  return (
    <group ref={group}>
      <ControlledNotebook ctlRef={nb} />
    </group>
  );
}

/** Notebook whose `open` is driven imperatively via userData.setOpen (no React churn) */
function ControlledNotebook({ ctlRef }: { ctlRef: React.RefObject<THREE.Group | null> }) {
  const cover = useRef<THREE.Group>(null!);
  const loose = useRef<THREE.Group>(null!);
  const band = useRef<THREE.Mesh>(null!);
  const w = 1.5;
  const h = 2.05;
  const spine = -w / 2;

  // setter attached once — used by the parent via userData.setOpen
  const setCtl = (g: THREE.Group | null) => {
    if (!g) return;
    (ctlRef as React.MutableRefObject<THREE.Group | null>).current = g;
    g.userData.setOpen = (open: number) => {
      if (cover.current) cover.current.rotation.z = open * 2.82;
      if (loose.current) {
        loose.current.rotation.z = open * 2.5;
        loose.current.visible = open > 0.02;
      }
      if (band.current) band.current.visible = open < 0.05;
    };
    g.userData.setOpen(0);
  };

  return (
    <group ref={setCtl}>
      <mesh castShadow receiveShadow position={[0, -0.02, 0]}>
        <boxGeometry args={[w + 0.06, 0.035, h + 0.06]} />
        <meshStandardMaterial color="#0f766e" roughness={0.6} />
      </mesh>
      <mesh castShadow receiveShadow position={[0.02, 0.075, 0]}>
        <boxGeometry args={[w - 0.04, 0.15, h - 0.03]} />
        <meshStandardMaterial color="#f9f6ee" roughness={0.92} />
      </mesh>
      <group ref={loose} position={[spine, 0.16, 0]} visible={false}>
        <mesh castShadow position={[w / 2, 0, 0]}>
          <boxGeometry args={[w - 0.03, 0.008, h - 0.02]} />
          <meshStandardMaterial color="#f9f6ee" roughness={0.92} />
        </mesh>
        {[-0.6, -0.3, 0, 0.3, 0.6].map((z) => (
          <mesh key={z} position={[w / 2 + 0.02, 0.006, z]}>
            <boxGeometry args={[w * 0.72, 0.002, 0.012]} />
            <meshStandardMaterial color="#c8d2dd" roughness={0.9} />
          </mesh>
        ))}
      </group>
      <group ref={cover} position={[spine, 0.17, 0]}>
        <mesh castShadow receiveShadow position={[w / 2 + 0.01, 0, 0]}>
          <boxGeometry args={[w + 0.06, 0.035, h + 0.06]} />
          <meshStandardMaterial color="#0f766e" roughness={0.6} />
        </mesh>
        <mesh position={[w / 2 + 0.01, 0.02, 0]}>
          <boxGeometry args={[w * 0.42, 0.006, h * 0.3]} />
          <meshStandardMaterial color="#f9f6ee" roughness={0.85} />
        </mesh>
      </group>
      <mesh castShadow position={[spine - 0.012, 0.07, 0]}>
        <boxGeometry args={[0.045, 0.19, h + 0.06]} />
        <meshStandardMaterial color="#0b5a54" roughness={0.6} />
      </mesh>
      {/* elastic band shown when closed */}
      <mesh ref={band} position={[0.35, 0.19, 0]}>
        <boxGeometry args={[0.05, 0.015, h + 0.07]} />
        <meshStandardMaterial color="#23201a" roughness={0.7} />
      </mesh>
    </group>
  );
}

function Rig() {
  const { camera, size } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, dt) => {
    const p = story.progress;
    const s3 = seg(p, 0.3, 0.47);
    const s5 = seg(p, 0.6, 0.75);
    const s7 = seg(p, 0.9, 1.0);
    const k = 1 - Math.pow(0.001, dt);

    const targetZ = 7 - s3 * 2.3 + s5 * 2.4 - s7 * 1.2;
    const targetY = 0.1 + s3 * 0.1 - s5 * 0.15;
    const px = story.pointer.x * (size.width < 768 ? 0.12 : 0.38);
    const py = story.pointer.y * (size.width < 768 ? 0.08 : 0.22);

    camera.position.x = lerp(camera.position.x, px, k);
    camera.position.y = lerp(camera.position.y, targetY + py, k);
    camera.position.z = lerp(camera.position.z, targetZ, k);
    look.set(lerp(0, px * 0.4, 0.5), lerp(0, 0.05 + py * 0.3, 0.5), 0);
    camera.lookAt(look);
  });
  return null;
}

export default function HeroScene({ quality = 2, active = true }: { quality?: 0 | 1 | 2; active?: boolean }) {
  return (
    <Canvas
      shadows={quality === 2}
      dpr={quality === 2 ? [1, 2] : quality === 1 ? [1, 1.5] : 1}
      camera={{ position: [0, 0.1, 7], fov: 38, near: 0.1, far: 40 }}
      gl={{ antialias: quality > 0, alpha: true, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden="true"
      style={{ background: 'transparent' }}
    >
      <StudioEnv intensity={quality === 0 ? 0.8 : 1} />
      <Rig />
      {OBJECTS.map((cfg, i) => (
        <FlyingObject key={cfg.kind} cfg={cfg} index={i} />
      ))}
      <HeroNotebook />
      {quality > 0 && (
        <ContactShadows position={[0, -2.6, 0]} opacity={quality === 2 ? 0.34 : 0.2} scale={18} blur={2.8} far={5} resolution={256} color="#3d3423" />
      )}
    </Canvas>
  );
}
