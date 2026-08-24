import type { ModelKind } from '../data/products';
import {
  BallPen, GelPen, FountainPen, Pencil, Notebook, Diary, Marker, Highlighter,
  Calculator, Eraser, Ruler, PencilBox, Sharpener,
} from './models';

/** Maps a product's model kind to a viewer-ready composition (centered, ~2 units tall). */
export default function ProductModel({ kind, colorHex = '#1d4ed8' }: { kind: ModelKind; colorHex?: string }) {
  switch (kind) {
    case 'ballpen':
      return (
        <group rotation={[0.1, 0, Math.PI / 2.2]} position={[0, 0.15, 0]}>
          <BallPen color={colorHex} />
        </group>
      );
    case 'gelpen':
      return (
        <group rotation={[0.1, 0, Math.PI / 2.2]} position={[0, 0.15, 0]}>
          <GelPen color={colorHex} />
        </group>
      );
    case 'fountain':
      return (
        <group rotation={[0.08, 0, Math.PI / 2.15]} position={[0, 0.2, 0]}>
          <FountainPen color={colorHex === '#1d4ed8' ? '#191713' : colorHex} />
        </group>
      );
    case 'pencil':
      return (
        <group rotation={[0.1, 0, Math.PI / 2.3]} position={[0, 0.1, 0]}>
          <Pencil color="#f2b90d" />
        </group>
      );
    case 'marker':
      return (
        <group rotation={[0.1, 0, Math.PI / 2.2]} position={[0, 0.15, 0]}>
          <Marker color={colorHex} />
        </group>
      );
    case 'highlighter':
      return (
        <group rotation={[0.08, 0, Math.PI / 2.3]} position={[0, 0.12, 0]}>
          <Highlighter color={colorHex} />
        </group>
      );
    case 'notebook':
      return (
        <group rotation={[-0.3, 0.35, 0]} position={[0, 0, 0]}>
          <Notebook open={0.12} color="#0f766e" />
        </group>
      );
    case 'drawingbook':
      return (
        <group rotation={[-0.32, 0.3, 0]}>
          <Notebook open={0.3} color="#e8e2d2" />
        </group>
      );
    case 'diary':
      return (
        <group rotation={[-0.25, 0.4, 0]}>
          <Diary color={colorHex === '#1d4ed8' ? '#7c4a21' : colorHex} />
        </group>
      );
    case 'calculator':
      return (
        <group rotation={[-0.5, 0, 0]} position={[0, -0.05, 0]}>
          <Calculator />
        </group>
      );
    case 'pencilbox':
      return (
        <group rotation={[0, 0.3, 0]}>
          <PencilBox color={colorHex} />
        </group>
      );
    case 'eraser':
      return <Eraser />;
    case 'geometry':
      return (
        <group>
          <Ruler length={1.7} rotation={[0, 0.5, 0]} position={[-0.15, 0.05, 0.25]} />
          <Pencil color="#1d4ed8" rotation={[0.2, 0, Math.PI / 2.4]} position={[0.25, 0.1, -0.25]} scale={0.9} />
          <Eraser position={[0.15, 0, 0.42]} scale={0.8} />
          {/* compass */}
          <group position={[-0.55, 0.1, -0.3]} rotation={[0, 0.3, 0]}>
            <mesh position={[-0.09, 0.35, 0]} rotation={[0, 0, 0.2]}>
              <cylinderGeometry args={[0.025, 0.012, 0.75, 10]} />
              <meshStandardMaterial color="#d8d3c8" metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[0.11, 0.35, 0]} rotation={[0, 0, -0.2]}>
              <cylinderGeometry args={[0.025, 0.012, 0.75, 10]} />
              <meshStandardMaterial color="#d8d3c8" metalness={0.9} roughness={0.25} />
            </mesh>
            <mesh position={[0.01, 0.72, 0]}>
              <sphereGeometry args={[0.05, 14, 10]} />
              <meshStandardMaterial color="#23201a" roughness={0.5} />
            </mesh>
          </group>
          <Sharpener position={[0.6, 0, 0.15]} />
        </group>
      );
    case 'stapler':
      return (
        <group rotation={[0, 0.4, 0]}>
          <mesh castShadow position={[0, 0.08, 0]}>
            <boxGeometry args={[1.05, 0.12, 0.24]} />
            <meshStandardMaterial color="#23201a" roughness={0.4} />
          </mesh>
          <group position={[-0.42, 0.16, 0]} rotation={[0, 0, -0.22]}>
            <mesh castShadow position={[0.44, 0.06, 0]}>
              <boxGeometry args={[1.0, 0.16, 0.22]} />
              <meshStandardMaterial color="#c4bfb2" metalness={0.85} roughness={0.25} />
            </mesh>
          </group>
        </group>
      );
    case 'giftset':
      return (
        <group>
          <group rotation={[-0.3, 0.25, 0]} position={[0, -0.25, 0]}>
            <Diary color="#191713" />
          </group>
          <group rotation={[0.1, 0.35, Math.PI / 2.1]} position={[0.1, 0.35, 0.45]}>
            <FountainPen color="#191713" />
          </group>
        </group>
      );
    default:
      return (
        <group rotation={[0.1, 0, Math.PI / 2.2]} position={[0, 0.15, 0]}>
          <BallPen color={colorHex} />
        </group>
      );
  }
}
