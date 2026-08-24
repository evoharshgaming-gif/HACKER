import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import gsap from 'gsap';
import * as THREE from 'three';
import { Notebook, BallPen, Pencil, StudioEnv } from './models';
import Safe3D from './Safe3D';

interface Props {
  onCaption: (text: string) => void;
  onDone: () => void;
}

/** Stylized delivery tempo whose wheels spin only while moving */
function MovingVan({ group }: { group: React.RefObject<THREE.Group | null> }) {
  const wheels = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Group>(null!);
  const prevX = useRef(9);

  useFrame((state, dt) => {
    const g = group.current;
    const speed = g ? Math.abs(g.position.x - prevX.current) / Math.max(dt, 0.0001) : 0;
    if (g) prevX.current = g.position.x;
    if (wheels.current) wheels.current.children.forEach((w) => (w.rotation.z -= dt * Math.min(speed, 12) * 1.4));
    if (body.current) {
      body.current.position.y = Math.sin(state.clock.elapsedTime * 9) * 0.012 * Math.min(speed, 1);
    }
  });

  return (
    <group ref={group} position={[9, -0.62, 0]} rotation={[0, -0.15, 0]}>
      <group ref={body}>
        <group>
          {/* cabin */}
          <mesh castShadow position={[1.05, 0.62, 0]}>
            <boxGeometry args={[0.85, 0.72, 1.0]} />
            <meshStandardMaterial color="#f3efe4" roughness={0.35} metalness={0.05} />
          </mesh>
          <mesh position={[1.51, 0.6, 0]} rotation={[0, 0, -0.22]}>
            <boxGeometry args={[0.34, 0.5, 0.88]} />
            <meshStandardMaterial color="#20242b" roughness={0.12} metalness={0.4} />
          </mesh>
          {/* flatbed */}
          <mesh castShadow position={[-0.35, 0.34, 0]}>
            <boxGeometry args={[2.1, 0.14, 1.05]} />
            <meshStandardMaterial color="#46403a" roughness={0.55} />
          </mesh>
          {/* rails */}
          {[-0.49, 0.49].map((z) => (
            <mesh key={z} position={[-0.35, 0.5, z]}>
              <boxGeometry args={[2.1, 0.2, 0.04]} />
              <meshStandardMaterial color="#e25822" roughness={0.4} />
            </mesh>
          ))}
          {/* headlamps */}
          {[-0.32, 0.32].map((z) => (
            <mesh key={z} position={[1.49, 0.4, z]}>
              <boxGeometry args={[0.05, 0.09, 0.15]} />
              <meshStandardMaterial color="#fff8dc" emissive="#fff2c4" emissiveIntensity={0.8} />
            </mesh>
          ))}
        </group>
      </group>
      <group ref={wheels}>
        {[
          [0.95, 0.5], [0.95, -0.5], [-1.05, 0.5], [-1.05, -0.5],
        ].map(([x, z], i) => (
          <group key={i} position={[x, 0.3, z]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.3, 0.3, 0.18, 24]} />
              <meshStandardMaterial color="#1c1913" roughness={0.7} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.12, 0.12, 0.19, 16]} />
              <meshStandardMaterial color="#d8d3c8" roughness={0.3} metalness={0.8} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/** The full pack-and-ship scene, choreographed by a GSAP timeline */
function Scene({ onCaption, onDone }: Props) {
  const item1 = useRef<THREE.Group>(null!);
  const item2 = useRef<THREE.Group>(null!);
  const item3 = useRef<THREE.Group>(null!);
  const flaps = useRef<THREE.Group[]>([]);
  const tape = useRef<THREE.Mesh>(null!);
  const label = useRef<THREE.Mesh>(null!);
  const box = useRef<THREE.Group>(null!);
  const van = useRef<THREE.Group | null>(null);
  const mover = useRef<THREE.Group>(null!);

  const open = useRef(1);
  const setOpen = (o: number) => {
    open.current = o;
    const [l, r, b, f] = flaps.current;
    if (l) l.rotation.z = o * 2.45;
    if (r) r.rotation.z = -o * 2.45;
    if (b) b.rotation.x = -o * 2.45;
    if (f) f.rotation.x = o * 2.45;
    if (tape.current) tape.current.scale.z = Math.max(0.001, 1 - o * 8);
  };

  useEffect(() => {
    /* reset the whole scene so a StrictMode remount restarts cleanly */
    const startStates = [
      { pos: [-1.4, 1.15, 0.2] as const, scale: 0.42, rot: [-0.2, 0.5, 0] as const },
      { pos: [0.1, 1.6, -0.15] as const, scale: 0.5, rot: [0.3, 0, 1.2] as const },
      { pos: [1.5, 1.2, 0.15] as const, scale: 0.5, rot: [0.2, 0, -1.1] as const },
    ];
    [item1.current, item2.current, item3.current].forEach((it, i) => {
      const s = startStates[i];
      it.position.set(s.pos[0], s.pos[1], s.pos[2]);
      it.rotation.set(s.rot[0], s.rot[1], s.rot[2]);
      it.scale.setScalar(s.scale);
      it.visible = true;
    });
    box.current.position.set(0, -0.62, 0);
    box.current.rotation.set(0, 0, 0);
    mover.current.position.set(0, 0, 0);
    if (van.current) van.current.position.set(9, -0.62, 0);
    if (tape.current) tape.current.scale.z = 0.001;
    (label.current.material as THREE.Material).opacity = 0;
    setOpen(1);

    const items = [item1.current, item2.current, item3.current];
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: onDone });

    tl.call(() => onCaption('Packing your stationery…'), [], 0.05);
    items.forEach((it, i) => {
      tl.to(it.position, { x: 0, y: -0.35, z: 0, duration: 0.65, ease: 'power2.in' }, 0.1 + i * 0.18);
      tl.to(it.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.65, ease: 'power2.in' }, 0.15 + i * 0.18);
      tl.to(it.rotation, { y: `+=${Math.PI * 1.5}`, duration: 0.65 }, 0.1 + i * 0.18);
    });

    tl.call(() => onCaption('Sealing the box…'), [], 1.05);
    tl.to(open, { current: 0.02, duration: 0.6, onUpdate: () => setOpen(open.current) }, 1.1);
    tl.to(tape.current.scale, { z: 1, duration: 0.4, ease: 'power2.out' }, 1.7);
    tl.to(box.current.rotation, { y: `+=${Math.PI * 2}`, duration: 1.0, ease: 'power3.inOut' }, 1.75);
    tl.to((label.current.material as THREE.Material), { opacity: 1, duration: 0.5 }, 2.15);

    tl.call(() => onCaption('Handing over to your delivery partner…'), [], 2.45);
    tl.to(van.current!.position, { x: 2.75, duration: 1.0, ease: 'power3.out' }, 2.5);
    tl.to(box.current.position, { x: 2.4, y: -0.28, duration: 0.55, ease: 'power2.in' }, 3.35);
    tl.to(box.current.rotation, { y: 0, duration: 0.5 }, 3.35);
    tl.add(() => {
      // reparent box into mover so both drive off together — visually: tween both
    }, 3.95);
    tl.to(mover.current.position, { x: -16, duration: 1.25, ease: 'power2.in' }, 4.05);

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <group>
      {/* road strip */}
      <mesh position={[0, -0.66, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 3.2]} />
        <meshStandardMaterial color="#ddd5c2" roughness={0.95} />
      </mesh>

      {/* the parcel */}
      <group ref={mover}>
        <group ref={box} position={[0, -0.62, 0]} scale={1.1}>
          <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
            <boxGeometry args={[1.2, 0.7, 0.9]} />
            <meshStandardMaterial color="#c79b66" roughness={0.85} />
          </mesh>
          <group ref={(g) => { if (g) flaps.current[0] = g; }} position={[-0.6, 0.7, 0]}>
            <mesh castShadow position={[-0.3, 0, 0]}>
              <boxGeometry args={[0.6, 0.025, 0.9]} />
              <meshStandardMaterial color="#bd9160" roughness={0.85} />
            </mesh>
          </group>
          <group ref={(g) => { if (g) flaps.current[1] = g; }} position={[0.6, 0.7, 0]}>
            <mesh castShadow position={[0.3, 0, 0]}>
              <boxGeometry args={[0.6, 0.025, 0.9]} />
              <meshStandardMaterial color="#bd9160" roughness={0.85} />
            </mesh>
          </group>
          <group ref={(g) => { if (g) flaps.current[2] = g; }} position={[0, 0.7, -0.45]}>
            <mesh castShadow position={[0, 0, -0.225]}>
              <boxGeometry args={[1.18, 0.025, 0.45]} />
              <meshStandardMaterial color="#c4985f" roughness={0.85} />
            </mesh>
          </group>
          <group ref={(g) => { if (g) flaps.current[3] = g; }} position={[0, 0.7, 0.45]}>
            <mesh castShadow position={[0, 0, 0.225]}>
              <boxGeometry args={[1.18, 0.025, 0.45]} />
              <meshStandardMaterial color="#c4985f" roughness={0.85} />
            </mesh>
          </group>
          <mesh ref={tape} position={[0, 0.706, 0]}>
            <boxGeometry args={[1.22, 0.012, 0.18]} />
            <meshStandardMaterial color="#e25822" roughness={0.35} />
          </mesh>
          <mesh ref={label} position={[0.601, 0.38, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.44, 0.3]} />
            <meshStandardMaterial color="#fbf8f1" roughness={0.6} transparent opacity={0} />
          </mesh>
        </group>
        <MovingVan group={van} />
      </group>

      {/* products hovering before packing */}
      <Float speed={2} floatIntensity={0.8} rotationIntensity={0.4}>
        <group ref={item1} position={[-1.4, 1.15, 0.2]} rotation={[-0.2, 0.5, 0]} scale={0.42}>
          <Notebook open={0.08} color="#0f766e" />
        </group>
        <group ref={item2} position={[0.1, 1.6, -0.15]} rotation={[0.3, 0, 1.2]} scale={0.5}>
          <BallPen color="#e25822" />
        </group>
        <group ref={item3} position={[1.5, 1.2, 0.15]} rotation={[0.2, 0, -1.1]} scale={0.5}>
          <Pencil color="#f2b90d" />
        </group>
      </Float>
    </group>
  );
}

export default function CinematicCanvas(props: Props) {
  return (
    <Safe3D className="h-full w-full" fallback={<div className="h-full w-full bg-gradient-to-b from-cream to-cream-deep" />}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.5, 6.4], fov: 36 }}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <StudioEnv intensity={0.95} />
        <fog attach="fog" args={['#f6f2e9', 10, 24]} />
        <Scene {...props} />
        <ContactShadows position={[0, -0.665, 0]} opacity={0.32} scale={16} blur={2.4} far={3} resolution={256} color="#3d3423" />
      </Canvas>
    </Safe3D>
  );
}
