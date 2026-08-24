import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { DeliveryBox, Pencil, StudioEnv } from './models';
import Safe3D from './Safe3D';

function Box() {
  const g = useRef<THREE.Group>(null!);
  useFrame((state) => {
    if (g.current) g.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.5;
  });
  return (
    <group ref={g} position={[0, -0.65, 0]} scale={0.85}>
      <DeliveryBox open={0.6} label={false} />
      <group position={[0.15, 1.05, 0]} rotation={[0.3, 0, 0.9]} scale={0.5}>
        <Pencil color="#f2b90d" />
      </group>
    </group>
  );
}

/** Tiny 3D parcel for the empty-cart state */
export default function MiniBoxCanvas({ className }: { className?: string }) {
  return (
    <Safe3D
      className={className}
      fallback={
        <div className="flex h-full w-full items-center justify-center text-4xl" aria-hidden>
          📦
        </div>
      }
    >
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.5, 3.6], fov: 35 }} gl={{ antialias: true, alpha: true }}>
        <StudioEnv intensity={0.9} />
        <Float speed={1.4} floatIntensity={0.5} rotationIntensity={0.08}>
          <Box />
        </Float>
        <ContactShadows position={[0, -1.05, 0]} opacity={0.28} scale={5} blur={2.4} far={2.5} resolution={128} color="#3d3423" />
      </Canvas>
    </Safe3D>
  );
}
