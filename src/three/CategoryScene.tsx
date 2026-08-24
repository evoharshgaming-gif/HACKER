import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { lerp } from '../lib/story';
import {
  BallPen, GelPen, FountainPen, Pencil, Marker, Highlighter,
  Notebook, Diary, Calculator, Ruler, StudioEnv,
} from './models';
import Safe3D from './Safe3D';
import type { CategoryId } from '../data/products';

interface SceneProps {
  hovered: boolean;
}

function Orbit({ children, radius, speed = 0.5, offset = 0 }: { children: React.ReactNode; radius: number; speed?: number; offset?: number }) {
  const g = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset;
    g.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.7 + offset) * 0.14, Math.sin(t) * radius);
    g.current.rotation.y = -t + Math.PI / 2;
  });
  return <group ref={g}>{children}</group>;
}

function WritingScene() {
  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.5}>
        <FountainPen position={[0, -0.15, 0]} scale={1.25} />
      </Float>
      <Orbit radius={1.25} speed={0.5} offset={0}>
        <group rotation={[0.4, 0, -0.5]} scale={0.85}><BallPen color="#1d4ed8" /></group>
      </Orbit>
      <Orbit radius={1.25} speed={0.5} offset={2.1}>
        <group rotation={[0.4, 0, -0.5]} scale={0.85}><GelPen color="#e25822" /></group>
      </Orbit>
      <Orbit radius={1.25} speed={0.5} offset={4.2}>
        <group rotation={[0.4, 0, -0.5]} scale={0.85}><BallPen color="#16a34a" /></group>
      </Orbit>
    </group>
  );
}

function NotebookOpen() {
  const coverAngleRef = useRef<THREE.Group>(null!);
  const inner = useRef(0);
  useFrame((state) => {
    const open = 0.22 + (Math.sin(state.clock.elapsedTime * 0.6) * 0.5 + 0.5) * 0.62;
    inner.current = open;
    if (coverAngleRef.current) coverAngleRef.current.rotation.z = open * 2.7;
  });
  const w = 1.4;
  const h = 1.95;
  return (
    <group position={[0, -0.35, 0]} rotation={[-0.42, 0.3, 0]}>
      <mesh castShadow position={[0, -0.02, 0]}>
        <boxGeometry args={[w + 0.06, 0.035, h + 0.06]} />
        <meshStandardMaterial color="#c77a3a" roughness={0.6} />
      </mesh>
      <mesh castShadow position={[0.02, 0.075, 0]}>
        <boxGeometry args={[w - 0.04, 0.15, h - 0.03]} />
        <meshStandardMaterial color="#f9f6ee" roughness={0.92} />
      </mesh>
      <group ref={coverAngleRef} position={[-w / 2, 0.17, 0]}>
        <mesh castShadow position={[w / 2 + 0.01, 0, 0]}>
          <boxGeometry args={[w + 0.06, 0.035, h + 0.06]} />
          <meshStandardMaterial color="#c77a3a" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function SchoolScene() {
  return (
    <group>
      <NotebookOpen />
      <Orbit radius={1.35} speed={0.35} offset={1}>
        <group rotation={[0.3, 0, 1.1]} scale={0.9}><Pencil color="#f2b90d" /></group>
      </Orbit>
      <Orbit radius={1.5} speed={0.3} offset={3.6}>
        <group rotation={[0.3, 0, -1.0]} scale={0.8}><Pencil color="#dc2626" /></group>
      </Orbit>
    </group>
  );
}

function ArtScene() {
  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.4}>
        <group rotation={[-0.55, 0.4, 0]} position={[0, -0.25, 0]}>
          <Notebook open={0.5} color="#f3ede0" w={1.5} h={2.0} />
        </group>
      </Float>
      <Orbit radius={1.35} speed={0.45} offset={0}>
        <group rotation={[0.3, 0, -0.7]} scale={0.85}><Marker color="#e25822" /></group>
      </Orbit>
      <Orbit radius={1.35} speed={0.45} offset={2.1}>
        <group rotation={[0.3, 0, -0.7]} scale={0.85}><Highlighter color="#a3e635" /></group>
      </Orbit>
      <Orbit radius={1.35} speed={0.45} offset={4.2}>
        <group rotation={[0.3, 0, -0.7]} scale={0.85}><Marker color="#7c3aed" /></group>
      </Orbit>
    </group>
  );
}

function OfficeScene() {
  return (
    <group>
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.4}>
        <group rotation={[-0.45, 0.25, 0]} position={[0.1, -0.3, 0]}>
          <Calculator />
        </group>
      </Float>
      <Orbit radius={1.3} speed={0.32} offset={0.6}>
        <group rotation={[Math.PI / 2, 0, 0.5]}><Ruler length={1.6} /></group>
      </Orbit>
      <Orbit radius={1.45} speed={0.38} offset={3.2}>
        <group rotation={[0.3, 0, -0.9]} scale={0.85}><GelPen color="#1d4ed8" /></group>
      </Orbit>
    </group>
  );
}

function PremiumScene() {
  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.4}>
        <group rotation={[-0.28, 0.5, 0]} position={[0, -0.35, 0]}>
          <Diary color="#5b3a1a" />
        </group>
      </Float>
      <Orbit radius={1.2} speed={0.4} offset={0}>
        <group rotation={[0.2, 0, 0.7]} scale={1.05}><FountainPen color="#191713" /></group>
      </Orbit>
      {/* warm gold accent light for premium mood */}
      <pointLight position={[1.6, 1.4, 1.2]} intensity={6} color="#ffd9a0" distance={6} />
    </group>
  );
}

function HoverRig({ hovered, children }: SceneProps & { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null!);
  const speedMul = useRef(1);
  useFrame((state, dt) => {
    if (!g.current) return;
    const k = 1 - Math.pow(0.002, dt);
    speedMul.current = lerp(speedMul.current, hovered ? 1.9 : 1, k);
    g.current.scale.setScalar(lerp(g.current.scale.x, hovered ? 1.09 : 1, k));
    g.current.rotation.y += dt * 0.12 * speedMul.current;
    g.current.position.y = lerp(g.current.position.y, hovered ? 0.12 : 0, k);
    void state;
  });
  return <group ref={g}>{children}</group>;
}

const SCENES: Record<CategoryId, React.FC> = {
  writing: WritingScene,
  school: SchoolScene,
  art: ArtScene,
  office: OfficeScene,
  premium: PremiumScene,
};

/** Small self-contained 3D visual rendered inside each category card */
export default function CategoryCanvas({ category, hovered, active }: { category: CategoryId; hovered: boolean; active: boolean }) {
  const Scene = SCENES[category];
  return (
    <Safe3D
      className="h-full w-full"
      fallback={
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cream to-cream-deep">
          <span className="font-display text-5xl text-ink/10">S.</span>
        </div>
      }
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.7, 4.4], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={active ? 'always' : 'never'}
      >
        <StudioEnv intensity={0.92} />
        <HoverRig hovered={hovered}>
          <Scene />
        </HoverRig>
        <ContactShadows position={[0, -1.35, 0]} opacity={0.26} scale={8} blur={2.6} far={3} resolution={128} color="#3d3423" frames={Infinity} />
      </Canvas>
    </Safe3D>
  );
}
