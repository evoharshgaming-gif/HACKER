import { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import Safe3D from './Safe3D';
import ProductModel from './ProductModel';
import { StudioEnv } from './models';
import { usePerfTier } from '../lib/hooks';
import type { ModelKind } from '../data/products';

interface Props {
  kind: ModelKind;
  colorHex?: string;
  autoRotate?: boolean;
  className?: string;
  fallbackImg?: string;
  alt?: string;
}

/** Interactive 360° product viewer: drag to rotate, scroll to zoom, double-click to reset */
export default function ProductViewer({ kind, colorHex, autoRotate = true, className, fallbackImg, alt }: Props) {
  const controls = useRef<OrbitControlsImpl>(null);
  const tier = usePerfTier();

  const fallback = fallbackImg ? (
    <img src={fallbackImg} alt={alt ?? 'Product image'} className="h-full w-full object-cover" loading="lazy" />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-cream-deep">
      <span className="text-sm font-semibold text-ink-soft">Unable to load 3D view</span>
    </div>
  );

  return (
    <Safe3D className={className} fallback={fallback}>
      <div
        className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
        onDoubleClick={() => controls.current?.reset()}
        role="img"
        aria-label={alt ?? 'Interactive 3D product view'}
      >
        <Canvas
          dpr={tier === 2 ? [1, 2] : [1, 1.5]}
          camera={{ position: [0, 0.9, 4.6], fov: 36 }}
          shadows={tier === 2}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <StudioEnv />
            <ProductModel kind={kind} colorHex={colorHex} />
            <ContactShadows position={[0, -1.25, 0]} opacity={0.32} scale={9} blur={2.6} far={3} resolution={256} color="#3d3423" />
            <OrbitControls
              ref={controls}
              enablePan={false}
              autoRotate={autoRotate}
              autoRotateSpeed={1.6}
              minDistance={2.6}
              maxDistance={7}
              maxPolarAngle={Math.PI * 0.62}
              minPolarAngle={Math.PI * 0.15}
              makeDefault
            />
          </Suspense>
        </Canvas>
      </div>
    </Safe3D>
  );
}
