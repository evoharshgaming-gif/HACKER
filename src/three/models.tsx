import { useRef } from 'react';
import { useFrame, type ThreeElements } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

type GroupProps = ThreeElements['group'];

/**
 * Procedural product-quality stationery models.
 * Built from primitives with painterly PBR materials — no external assets,
 * centered pivots, ~unit scale. Wrap in <Float> or animate in scenes.
 */

/* ---------------------------------- materials ---------------------------------- */

const gloss = (color: string, roughness = 0.28) => (
  <meshStandardMaterial color={color} roughness={roughness} metalness={0.08} envMapIntensity={1.1} />
);
const matte = (color: string, roughness = 0.7) => (
  <meshStandardMaterial color={color} roughness={roughness} metalness={0.02} />
);
const metal = (color = '#d8d3c8') => (
  <meshStandardMaterial color={color} roughness={0.24} metalness={0.9} envMapIntensity={1.6} />
);
const paper = <meshStandardMaterial color="#f9f6ee" roughness={0.92} metalness={0} />;
export const KRAFT = '#c79b66';

/* ------------------------------------ pens ------------------------------------ */

export function BallPen({ color = '#1d4ed8', ...props }: { color?: string } & GroupProps) {
  return (
    <group {...props}>
      {/* body */}
      <mesh castShadow position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.066, 0.075, 1.55, 24]} />
        {gloss(color)}
      </mesh>
      {/* grip */}
      <mesh castShadow position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.078, 0.072, 0.34, 24]} />
        <meshStandardMaterial color="#23201a" roughness={0.6} />
      </mesh>
      {/* tip cone */}
      <mesh castShadow position={[0, -0.87, 0]}>
        <coneGeometry args={[0.055, 0.2, 24]} />
        {metal()}
      </mesh>
      {/* needle */}
      <mesh castShadow position={[0, -0.99, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.012, 0.1, 12]} />
        {metal('#c9c4b8')}
      </mesh>
      {/* top cap */}
      <mesh castShadow position={[0, 0.86, 0]}>
        <cylinderGeometry args={[0.06, 0.066, 0.12, 24]} />
        {gloss('#23201a', 0.4)}
      </mesh>
      {/* click button */}
      <mesh castShadow position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.035, 0.04, 0.08, 16]} />
        {metal('#b8b3a6')}
      </mesh>
      {/* clip */}
      <mesh castShadow position={[0.085, 0.55, 0]}>
        <boxGeometry args={[0.025, 0.45, 0.06]} />
        {gloss('#23201a', 0.4)}
      </mesh>
    </group>
  );
}

export function GelPen({ color = '#e25822', ...props }: { color?: string } & GroupProps) {
  return (
    <group {...props}>
      <mesh castShadow position={[0, 0, 0]}>
        <capsuleGeometry args={[0.06, 1.35, 8, 20]} />
        <meshStandardMaterial color="#efece4" roughness={0.12} metalness={0} transparent opacity={0.72} />
      </mesh>
      {/* ink tube */}
      <mesh castShadow position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.036, 0.036, 1.25, 16]} />
        {gloss(color, 0.35)}
      </mesh>
      {/* cap */}
      <mesh castShadow position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.068, 0.062, 0.34, 20]} />
        {gloss(color)}
      </mesh>
      <mesh castShadow position={[0, 0.98, 0]}>
        <sphereGeometry args={[0.05, 16, 12]} />
        {gloss(color)}
      </mesh>
      {/* tip */}
      <mesh castShadow position={[0, -0.75, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.048, 0.16, 20]} />
        {metal()}
      </mesh>
      <mesh castShadow position={[0, -0.86, 0]}>
        <sphereGeometry args={[0.012, 8, 8]} />
        {metal('#8a8578')}
      </mesh>
      {/* grip ribs */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, -0.52 - i * 0.055, 0]}>
          <torusGeometry args={[0.062, 0.008, 8, 24]} />
          <meshStandardMaterial color="#23201a" roughness={0.65} />
        </mesh>
      ))}
    </group>
  );
}

export function FountainPen({ color = '#191713', trim = '#c9a227', ...props }: { color?: string; trim?: string } & GroupProps) {
  return (
    <group {...props}>
      {/* barrel */}
      <mesh castShadow position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.085, 0.075, 1.15, 28]} />
        {gloss(color, 0.22)}
      </mesh>
      {/* barrel end dome */}
      <mesh castShadow position={[0, -0.42, 0]}>
        <sphereGeometry args={[0.075, 24, 16]} />
        {gloss(color, 0.22)}
      </mesh>
      {/* cap */}
      <mesh castShadow position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.09, 0.088, 0.6, 28]} />
        {gloss(color, 0.22)}
      </mesh>
      <mesh castShadow position={[0, 1.28, 0]}>
        <sphereGeometry args={[0.088, 24, 16]} />
        {gloss(color, 0.22)}
      </mesh>
      {/* gold band */}
      <mesh position={[0, 0.66, 0]}>
        <torusGeometry args={[0.086, 0.016, 12, 32]} />
        {metal(trim)}
      </mesh>
      {/* clip */}
      <mesh castShadow position={[0.1, 1.0, 0]}>
        <boxGeometry args={[0.02, 0.4, 0.045]} />
        {metal(trim)}
      </mesh>
      {/* nib */}
      <mesh castShadow position={[0, -0.56, 0]} scale={[1, 1, 0.45]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.062, 0.26, 24]} />
        {metal(trim)}
      </mesh>
    </group>
  );
}

export function Pencil({ color = '#f2b90d', ...props }: { color?: string } & GroupProps) {
  return (
    <group {...props}>
      {/* hex body */}
      <mesh castShadow position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.058, 0.058, 1.55, 6]} />
        <meshStandardMaterial color={color} roughness={0.42} metalness={0.02} />
      </mesh>
      {/* wood cone */}
      <mesh castShadow position={[0, -0.71, 0]}>
        <coneGeometry args={[0.058, 0.24, 24]} />
        <meshStandardMaterial color="#e5c69b" roughness={0.8} />
      </mesh>
      {/* graphite */}
      <mesh castShadow position={[0, -0.84, 0]}>
        <coneGeometry args={[0.018, 0.08, 12]} />
        <meshStandardMaterial color="#2b2926" roughness={0.35} />
      </mesh>
      {/* end paint dip */}
      <mesh castShadow position={[0, 0.972, 0]}>
        <cylinderGeometry args={[0.06, 0.058, 0.035, 6]} />
        <meshStandardMaterial color="#dc2626" roughness={0.4} />
      </mesh>
    </group>
  );
}

export function Marker({ color = '#0ea5e9', ...props }: { color?: string } & GroupProps) {
  return (
    <group {...props}>
      <mesh castShadow position={[0, -0.08, 0]}>
        <cylinderGeometry args={[0.088, 0.088, 1.05, 24]} />
        {gloss('#efece4', 0.32)}
      </mesh>
      {/* colour band */}
      <mesh position={[0, -0.28, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.3, 24]} />
        {gloss(color)}
      </mesh>
      {/* cap */}
      <mesh castShadow position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.094, 0.09, 0.44, 24]} />
        {gloss(color)}
      </mesh>
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.07, 0.088, 0.1, 24]} />
        {gloss('#23201a', 0.4)}
      </mesh>
      <mesh castShadow position={[0, -0.68, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.08, 16]} />
        {gloss(color, 0.4)}
      </mesh>
    </group>
  );
}

export function Highlighter({ color = '#f9a8d4', ...props }: { color?: string } & GroupProps) {
  return (
    <group {...props} scale={[1, 1, 0.72]}>
      <mesh castShadow position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.95, 24]} />
        {gloss('#f3efe6', 0.35)}
      </mesh>
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.102, 0.102, 0.18, 24]} />
        {gloss(color, 0.3)}
      </mesh>
      <mesh castShadow position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.105, 0.102, 0.42, 24]} />
        {gloss(color, 0.3)}
      </mesh>
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 0.1, 24]} />
        {gloss('#23201a', 0.4)}
      </mesh>
    </group>
  );
}

/* ---------------------------------- desk items ---------------------------------- */

export function Eraser({ ...props }: GroupProps) {
  return (
    <group {...props}>
      <RoundedBox castShadow args={[0.85, 0.26, 0.4]} radius={0.05}>
        <meshStandardMaterial color="#f5f2ea" roughness={0.85} />
      </RoundedBox>
      <mesh castShadow position={[-0.08, 0, 0]}>
        <boxGeometry args={[0.42, 0.27, 0.41]} />
        <meshStandardMaterial color="#27466e" roughness={0.55} />
      </mesh>
    </group>
  );
}

export function Sharpener({ ...props }: GroupProps) {
  return (
    <group {...props}>
      <RoundedBox castShadow args={[0.34, 0.18, 0.26]} radius={0.04}>
        {gloss('#e25822', 0.35)}
      </RoundedBox>
      <mesh castShadow position={[0, 0.095, 0]} rotation={[0, 0, -0.16]}>
        <boxGeometry args={[0.26, 0.015, 0.14]} />
        {metal()}
      </mesh>
      <mesh position={[0.06, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.005, 20]} />
        <meshStandardMaterial color="#23201a" roughness={0.4} />
      </mesh>
    </group>
  );
}

export function Ruler({ length = 2, color = '#f0b429', ...props }: { length?: number; color?: string } & GroupProps) {
  const ticks = Array.from({ length: 19 }, (_, i) => i + 1);
  return (
    <group {...props}>
      <RoundedBox castShadow args={[length, 0.035, 0.3]} radius={0.015}>
        <meshStandardMaterial color={color} roughness={0.3} transparent opacity={0.92} />
      </RoundedBox>
      {ticks.map((i) => (
        <mesh key={i} position={[-length / 2 + (i * length) / 20, 0.02, 0.1 - (i % 5 === 0 ? 0.02 : 0)]}>
          <boxGeometry args={[0.012, 0.004, i % 5 === 0 ? 0.12 : 0.06]} />
          <meshStandardMaterial color="#23201a" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

export function Calculator({ color = '#26221d', ...props }: { color?: string } & GroupProps) {
  const keys = Array.from({ length: 20 }, (_, i) => i);
  return (
    <group {...props}>
      <RoundedBox castShadow args={[1.25, 0.13, 1.6]} radius={0.06}>
        <meshStandardMaterial color={color} roughness={0.45} metalness={0.05} />
      </RoundedBox>
      {/* display */}
      <mesh castShadow position={[0, 0.075, -0.52]}>
        <boxGeometry args={[1.02, 0.03, 0.32]} />
        <meshStandardMaterial color="#dcfce7" emissive="#b8f0cd" emissiveIntensity={0.25} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.075, -0.52]}>
        <boxGeometry args={[1.02, 0.032, 0.32]} />
        <meshStandardMaterial color="#14532d" roughness={0.4} transparent opacity={0.22} />
      </mesh>
      {/* keys */}
      {keys.map((i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const isAccent = col === 3;
        return (
          <RoundedBox
            key={i}
            castShadow
            args={[0.22, 0.07, 0.2]}
            radius={0.02}
            position={[-0.42 + col * 0.28, 0.085, -0.22 + row * 0.27]}
          >
            <meshStandardMaterial color={isAccent ? '#e25822' : '#45403a'} roughness={0.4} />
          </RoundedBox>
        );
      })}
    </group>
  );
}

export function PencilBox({ color = '#e25822', ...props }: { color?: string } & GroupProps) {
  return (
    <group {...props}>
      <RoundedBox castShadow args={[1.55, 0.26, 0.55]} radius={0.08}>
        <meshStandardMaterial color={color} roughness={0.32} metalness={0.04} />
      </RoundedBox>
      <RoundedBox castShadow args={[1.55, 0.09, 0.55]} radius={0.04} position={[0, 0.13, 0]}>
        <meshStandardMaterial color="#f5f2ea" roughness={0.35} />
      </RoundedBox>
      <mesh castShadow position={[0, 0.175, 0.2]}>
        <boxGeometry args={[0.18, 0.04, 0.08]} />
        {metal('#c9c4b8')}
      </mesh>
    </group>
  );
}

/* ---------------------------------- notebooks ---------------------------------- */

export type NotebookProps = GroupProps & {
  open?: number; // 0 closed → 1 fully open
  color?: string;
  w?: number;
  h?: number;
};

export function Notebook({ open = 0, color = '#0f766e', w = 1.5, h = 2.05, ...props }: NotebookProps) {
  const spine = -w / 2;
  const coverAngle = open * 2.82; // ~162°
  const pageAngle = open * 2.5;
  return (
    <group {...props}>
      {/* back cover */}
      <mesh castShadow receiveShadow position={[0, -0.02, 0]}>
        <boxGeometry args={[w + 0.06, 0.035, h + 0.06]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {/* page block */}
      <mesh castShadow receiveShadow position={[0.02, 0.075, 0]}>
        <boxGeometry args={[w - 0.04, 0.15, h - 0.03]} />
        {paper}
      </mesh>
      {/* page edge lines */}
      {[0.03, 0.075, 0.12].map((y) => (
        <mesh key={y} position={[w / 2 - 0.01, y, 0]}>
          <boxGeometry args={[0.004, 0.012, h - 0.05]} />
          <meshStandardMaterial color="#e7e0cf" roughness={0.9} />
        </mesh>
      ))}
      {/* loose page that lags the cover */}
      {open > 0.02 && (
        <group position={[spine, 0.16, 0]} rotation={[0, 0, pageAngle]}>
          <mesh castShadow position={[w / 2, 0, 0]}>
            <boxGeometry args={[w - 0.03, 0.008, h - 0.02]} />
            {paper}
          </mesh>
          {/* printed lines */}
          {open > 0.35 &&
            [-0.6, -0.3, 0, 0.3, 0.6].map((z) => (
              <mesh key={z} position={[w / 2 + 0.02, 0.006, z]}>
                <boxGeometry args={[w * 0.72, 0.002, 0.012]} />
                <meshStandardMaterial color="#c8d2dd" roughness={0.9} />
              </mesh>
            ))}
        </group>
      )}
      {/* front cover */}
      <group position={[spine, 0.17, 0]} rotation={[0, 0, coverAngle]}>
        <mesh castShadow receiveShadow position={[w / 2 + 0.01, 0, 0]}>
          <boxGeometry args={[w + 0.06, 0.035, h + 0.06]} />
          <meshStandardMaterial color={color} roughness={0.6} />
        </mesh>
        {/* cover label */}
        <mesh position={[w / 2 + 0.01, 0.02, 0]}>
          <boxGeometry args={[w * 0.42, 0.006, h * 0.3]} />
          <meshStandardMaterial color="#f9f6ee" roughness={0.85} />
        </mesh>
      </group>
      {/* spine binding edge */}
      <mesh castShadow position={[spine - 0.012, 0.07, 0]}>
        <boxGeometry args={[0.045, 0.19, h + 0.06]} />
        <meshStandardMaterial color={new THREE.Color(color).multiplyScalar(0.75).getStyle()} roughness={0.6} />
      </mesh>
    </group>
  );
}

export function Diary({ color = '#7c4a21', ...props }: { color?: string } & GroupProps) {
  return (
    <group {...props}>
      <RoundedBox castShadow args={[1.45, 0.22, 2]} radius={0.05}>
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.03} />
      </RoundedBox>
      {/* page edges */}
      <mesh position={[0.73, 0, 0]}>
        <boxGeometry args={[0.02, 0.14, 1.9]} />
        <meshStandardMaterial color="#efe8d6" roughness={0.9} />
      </mesh>
      {/* elastic band */}
      <mesh position={[0.42, 0, 0]}>
        <boxGeometry args={[0.05, 0.235, 2.01]} />
        <meshStandardMaterial color="#23201a" roughness={0.7} />
      </mesh>
      {/* embossed plate */}
      <mesh position={[-0.2, 0.115, 0]}>
        <boxGeometry args={[0.5, 0.008, 0.7]} />
        {metal('#c9a227')}
      </mesh>
    </group>
  );
}

/* ---------------------------------- delivery ---------------------------------- */

export type DeliveryBoxProps = GroupProps & {
  open?: number; // 0 closed → 1 open
  tape?: boolean;
  label?: boolean;
};

export function DeliveryBox({ open = 0, tape = true, label = true, scale = 1, children, ...props }: DeliveryBoxProps) {
  const a = open * 2.45; // flap angle
  return (
    <group scale={scale} {...props}>
      {/* base */}
      <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
        <boxGeometry args={[1.2, 0.7, 0.9]} />
        <meshStandardMaterial color={KRAFT} roughness={0.85} />
      </mesh>
      {/* side flaps (left/right along x) */}
      <group position={[-0.6, 0.7, 0]} rotation={[0, 0, a]}>
        <mesh castShadow position={[-0.3, 0, 0]}>
          <boxGeometry args={[0.6, 0.025, 0.9]} />
          <meshStandardMaterial color="#bd9160" roughness={0.85} />
        </mesh>
      </group>
      <group position={[0.6, 0.7, 0]} rotation={[0, 0, -a]}>
        <mesh castShadow position={[0.3, 0, 0]}>
          <boxGeometry args={[0.6, 0.025, 0.9]} />
          <meshStandardMaterial color="#bd9160" roughness={0.85} />
        </mesh>
      </group>
      {/* front/back flaps */}
      <group position={[0, 0.7, -0.45]} rotation={[-a, 0, 0]}>
        <mesh castShadow position={[0, 0, -0.225]}>
          <boxGeometry args={[1.18, 0.025, 0.45]} />
          <meshStandardMaterial color="#c4985f" roughness={0.85} />
        </mesh>
      </group>
      <group position={[0, 0.7, 0.45]} rotation={[a, 0, 0]}>
        <mesh castShadow position={[0, 0, 0.225]}>
          <boxGeometry args={[1.18, 0.025, 0.45]} />
          <meshStandardMaterial color="#c4985f" roughness={0.85} />
        </mesh>
      </group>
      {/* tape (visible when closed) */}
      {tape && (
        <mesh position={[0, 0.706, 0]} scale={[1, 1, Math.max(0.001, 1 - open * 5)]}>
          <boxGeometry args={[1.22, 0.012, 0.18]} />
          <meshStandardMaterial color="#e25822" roughness={0.35} />
        </mesh>
      )}
      {/* shipping label */}
      {label && (
        <mesh position={[0.601, 0.38, 0.1]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.42, 0.26]} />
          <meshStandardMaterial color="#fbf8f1" roughness={0.6} />
        </mesh>
      )}
      {children}
    </group>
  );
}

export type VanProps = GroupProps & {
  driving?: boolean;
  cargo?: boolean;
};

export function Van({ driving = false, cargo = true, ...props }: VanProps) {
  const wheels = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Group>(null!);
  useFrame((state, dt) => {
    if (driving && wheels.current) {
      wheels.current.children.forEach((w) => (w.rotation.z -= dt * 6));
    }
    if (body.current) {
      body.current.position.y = driving ? Math.sin(state.clock.elapsedTime * 9) * 0.012 : 0;
      body.current.rotation.z = driving ? Math.sin(state.clock.elapsedTime * 7) * 0.004 : 0;
    }
  });
  return (
    <group {...props}>
      <group ref={body}>
        {/* main van body (panel style) */}
        <RoundedBox castShadow args={[2.5, 0.95, 1.05]} radius={0.1} position={[-0.15, 0.78, 0]}>
          <meshStandardMaterial color="#f3efe4" roughness={0.35} metalness={0.05} />
        </RoundedBox>
        {/* cabin front */}
        <RoundedBox castShadow args={[0.7, 0.6, 1.0]} radius={0.08} position={[1.28, 0.58, 0]}>
          <meshStandardMaterial color="#f3efe4" roughness={0.35} metalness={0.05} />
        </RoundedBox>
        {/* windshield */}
        <mesh position={[1.58, 0.82, 0]} rotation={[0, 0, -0.28]}>
          <boxGeometry args={[0.4, 0.05, 0.88]} />
          <meshStandardMaterial color="#20242b" roughness={0.12} metalness={0.4} />
        </mesh>
        {/* side windows */}
        <mesh position={[1.28, 0.72, 0]}>
          <boxGeometry args={[0.45, 0.28, 1.02]} />
          <meshStandardMaterial color="#20242b" roughness={0.12} metalness={0.4} />
        </mesh>
        {/* orange brand stripe */}
        <mesh position={[-0.2, 0.75, 0]}>
          <boxGeometry args={[2.35, 0.2, 1.07]} />
          <meshStandardMaterial color="#e25822" roughness={0.35} />
        </mesh>
        {/* stripe text stand-in: three dots */}
        {[-0.55, -0.2, 0.15].map((x) => (
          <mesh key={x} position={[x + 0.1, 0.86, 0.535]}>
            <boxGeometry args={[0.22, 0.1, 0.005]} />
            <meshStandardMaterial color="#fbf8f1" roughness={0.4} />
          </mesh>
        ))}
        {/* headlamps */}
        {[-0.32, 0.32].map((z) => (
          <mesh key={z} position={[1.64, 0.45, z]}>
            <boxGeometry args={[0.05, 0.1, 0.16]} />
            <meshStandardMaterial color="#fff8dc" emissive="#fff2c4" emissiveIntensity={0.9} />
          </mesh>
        ))}
        {/* bumper */}
        <mesh castShadow position={[1.66, 0.32, 0]}>
          <boxGeometry args={[0.1, 0.16, 1.02]} />
          <meshStandardMaterial color="#23201a" roughness={0.5} />
        </mesh>
        {/* cargo box on bed */}
        {cargo && (
          <group position={[-0.35, 1.13, 0]} scale={0.62}>
            <DeliveryBox open={0} position={[0, 0, 0]} />
          </group>
        )}
      </group>
      {/* wheels */}
      <group ref={wheels}>
        {[
          [0.95, 0.52],
          [0.95, -0.52],
          [-0.85, 0.52],
          [-0.85, -0.52],
        ].map(([x, z], i) => (
          <group key={i} position={[x, 0.3, z]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.3, 0.3, 0.16, 24]} />
              <meshStandardMaterial color="#1c1913" roughness={0.7} />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.13, 0.13, 0.17, 20]} />
              <meshStandardMaterial color="#d8d3c8" roughness={0.3} metalness={0.8} />
            </mesh>
            {/* spoke to read rotation */}
            <mesh position={[0.06, 0.086, 0]}>
              <boxGeometry args={[0.16, 0.02, 0.05]} />
              <meshStandardMaterial color="#8a8578" roughness={0.4} metalness={0.6} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ---------------------------------- scene helpers ---------------------------------- */

/** Local procedural studio environment (no network HDR needed). */
export function StudioEnv({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.35 * intensity} />
      <hemisphereLight args={['#fff8ea', '#d8cdb4', 0.5 * intensity]} />
      <directionalLight position={[4, 6, 3]} intensity={1.1 * intensity} />
      <Environment resolution={128}>
        <group>
          <Lightformer intensity={2.2 * intensity} position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 8, 1]} color="#fff7e8" />
          <Lightformer intensity={1.4 * intensity} position={[-5, 1, 0]} rotation={[0, Math.PI / 2, 0]} scale={[10, 4, 1]} color="#f6ead2" />
          <Lightformer intensity={1.1 * intensity} position={[5, 1, 1]} rotation={[0, -Math.PI / 2, 0]} scale={[10, 4, 1]} color="#ffffff" />
          <Lightformer intensity={0.6} position={[0, 2, -6]} scale={[10, 5, 1]} color="#e8dfca" />
        </group>
      </Environment>
    </>
  );
}
