import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { lerp } from '../lib/story';
import { Notebook, BallPen, Pencil, StudioEnv } from './models';
import Safe3D from './Safe3D';

/** Cardboard parcel with four animated flaps + stationery contents inside */
function Parcel({ progress }: { progress: React.MutableRefObject<number> }) {
  const left = useRef<THREE.Group>(null!);
  const right = useRef<THREE.Group>(null!);
  const back = useRef<THREE.Group>(null!);
  const front = useRef<THREE.Group>(null!);
  const contents = useRef<THREE.Group>(null!);
  const tape = useRef<THREE.Mesh>(null!);
  const whole = useRef<THREE.Group>(null!);
  const open = useRef(0.95);

  useFrame((state, dt) => {
    const target = Math.max(0.015, 0.95 - progress.current * 0.93);
    open.current = lerp(open.current, target, 1 - Math.pow(0.004, dt));
    const o = open.current;
    if (left.current) left.current.rotation.z = o * 2.45;
    if (right.current) right.current.rotation.z = -o * 2.45;
    if (back.current) back.current.rotation.x = -o * 2.45;
    if (front.current) front.current.rotation.x = o * 2.45;
    if (contents.current) contents.current.visible = o > 0.25;
    if (tape.current) {
      const t = Math.max(0.001, 1 - o * 6);
      tape.current.scale.z = t;
    }
    if (whole.current) {
      whole.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.35 + 0.3;
    }
  });

  return (
    <group ref={whole} scale={1.15} position={[0, -0.75, 0]}>
      <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
        <boxGeometry args={[1.2, 0.7, 0.9]} />
        <meshStandardMaterial color="#c79b66" roughness={0.85} />
      </mesh>
      <group ref={left} position={[-0.6, 0.7, 0]}>
        <mesh castShadow position={[-0.3, 0, 0]}>
          <boxGeometry args={[0.6, 0.025, 0.9]} />
          <meshStandardMaterial color="#bd9160" roughness={0.85} />
        </mesh>
      </group>
      <group ref={right} position={[0.6, 0.7, 0]}>
        <mesh castShadow position={[0.3, 0, 0]}>
          <boxGeometry args={[0.6, 0.025, 0.9]} />
          <meshStandardMaterial color="#bd9160" roughness={0.85} />
        </mesh>
      </group>
      <group ref={back} position={[0, 0.7, -0.45]}>
        <mesh castShadow position={[0, 0, -0.225]}>
          <boxGeometry args={[1.18, 0.025, 0.45]} />
          <meshStandardMaterial color="#c4985f" roughness={0.85} />
        </mesh>
      </group>
      <group ref={front} position={[0, 0.7, 0.45]}>
        <mesh castShadow position={[0, 0, 0.225]}>
          <boxGeometry args={[1.18, 0.025, 0.45]} />
          <meshStandardMaterial color="#c4985f" roughness={0.85} />
        </mesh>
      </group>
      <mesh ref={tape} position={[0, 0.706, 0]}>
        <boxGeometry args={[1.22, 0.012, 0.18]} />
        <meshStandardMaterial color="#e25822" roughness={0.35} />
      </mesh>
      <mesh position={[0.601, 0.38, 0.1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.42, 0.26]} />
        <meshStandardMaterial color="#fbf8f1" roughness={0.6} />
      </mesh>
      <group ref={contents}>
        <group position={[0, 0.72, 0]} scale={0.5} rotation={[-0.12, 0.4, 0]}>
          <Notebook open={0.06} color="#0f766e" />
        </group>
        <group position={[0.3, 0.8, 0.12]} rotation={[0.2, 0, 1.2]} scale={0.42}>
          <BallPen color="#1d4ed8" />
        </group>
        <group position={[-0.3, 0.78, -0.06]} rotation={[0.2, 0, -1.15]} scale={0.42}>
          <Pencil color="#f2b90d" />
        </group>
      </group>
    </group>
  );
}

/** Checkout companion 3D scene — a parcel that closes as the buyer completes the form */
export default function BoxCanvas({ progress, active }: { progress: React.MutableRefObject<number>; active: boolean }) {
  return (
    <Safe3D
      className="h-full w-full"
      fallback={
        <div className="flex h-full w-full items-center justify-center rounded-3xl bg-cream-deep text-sm font-semibold text-ink-soft">
          Your parcel is being prepared…
        </div>
      }
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.85, 4.1], fov: 34 }}
        shadows
        gl={{ antialias: true, alpha: true }}
        frameloop={active ? 'always' : 'never'}
      >
        <StudioEnv />
        <Float speed={1.2} rotationIntensity={0.06} floatIntensity={0.35}>
          <Parcel progress={progress} />
        </Float>
        <ContactShadows position={[0, -1.35, 0]} opacity={0.3} scale={7} blur={2.6} far={3} resolution={256} color="#3d3423" />
      </Canvas>
    </Safe3D>
  );
}
