import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';
import { Van, StudioEnv, DeliveryBox } from './models';
import Safe3D from './Safe3D';

/** moving road dashes to sell forward motion */
function RoadDashes() {
  const group = useRef<THREE.Group>(null!);
  const offsets = useMemo(() => Array.from({ length: 10 }, (_, i) => i * 3 - 12), []);
  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    g.children.forEach((dash) => {
      dash.position.x -= dt * 2.6;
      if (dash.position.x < -14) dash.position.x += 30;
    });
  });
  return (
    <group ref={group}>
      {offsets.map((x, i) => (
        <mesh key={i} position={[x, -0.615, 0]}>
          <boxGeometry args={[1.1, 0.015, 0.09]} />
          <meshStandardMaterial color="#fbf8f1" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

/** gentle floating dust/particulate for depth */
function Particles({ count = 70 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = Math.random() * 4 - 0.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, [count]);
  useFrame((state, dt) => {
    const pts = ref.current;
    if (!pts) return;
    pts.rotation.y += dt * 0.02;
    const attr = pts.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < attr.count; i++) {
      const y = attr.getY(i) + dt * 0.12;
      attr.setY(i, y > 3.6 ? -0.5 : y);
    }
    attr.needsUpdate = true;
    void state;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#cbbf9f" transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

function CameraDrift() {
  useFrame((state) => {
    const cam = state.camera;
    const t = state.clock.elapsedTime;
    cam.position.x = 3.1 + Math.sin(t * 0.18) * 0.35;
    cam.position.y = 1.7 + Math.sin(t * 0.13) * 0.12;
    cam.lookAt(0, 0.15, 0);
  });
  return null;
}

/** Celebration scene: Sharma parcel riding on the delivery tempo */
export default function DeliveryCanvas({ active = true }: { active?: boolean }) {
  return (
    <Safe3D
      className="h-full w-full"
      fallback={<div className="h-full w-full bg-gradient-to-b from-cream to-cream-deep" />}
    >
      <Canvas dpr={[1, 1.75]} camera={{ position: [3.1, 1.7, 5.6], fov: 34 }} shadows gl={{ antialias: true, alpha: true }} frameloop={active ? 'always' : 'never'}>
        <StudioEnv intensity={0.95} />
        <fog attach="fog" args={['#f6f2e9', 9, 22]} />
        <CameraDrift />
        {/* streetscape */}
        <mesh position={[0, -0.66, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[40, 3.4]} />
          <meshStandardMaterial color="#ded6c3" roughness={0.95} />
        </mesh>
        <mesh position={[0, -0.665, 2.6]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[40, 2]} />
          <meshStandardMaterial color="#ede7d8" roughness={0.95} />
        </mesh>
        <mesh position={[0, -0.665, -2.6]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[40, 2]} />
          <meshStandardMaterial color="#ede7d8" roughness={0.95} />
        </mesh>
        <RoadDashes />
        {/* hero van, driving in place */}
        <Van driving cargo={false} position={[0, -0.62, 0]} rotation={[0, 0.35, 0]} scale={1.12} />
        {/* the parcel on the bed */}
        <Float speed={1.6} floatIntensity={0.25} rotationIntensity={0.05}>
          <group position={[-0.42, 0.12, 0]} rotation={[0, 0.35, 0]} scale={0.62}>
            <DeliveryBox open={0} />
          </group>
        </Float>
        <Particles />
        <ContactShadows position={[0, -0.655, 0]} opacity={0.34} scale={14} blur={2.4} far={3} resolution={256} color="#3d3423" />
      </Canvas>
    </Safe3D>
  );
}
