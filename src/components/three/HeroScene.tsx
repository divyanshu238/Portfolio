'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import Processor from './Processor';
import Particles from './Particles';
import CloudNodes from './CloudNodes';
import NeuralLinks from './NeuralLinks';

interface HeroSceneProps {
  mouse: { x: number; y: number };
  scrollProgress: number;
}

function Scene({ mouse, scrollProgress }: HeroSceneProps) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.3} color="#e0e7ff" />
      <pointLight position={[-3, 2, 4]} intensity={0.5} color="#3b82f6" />
      <pointLight position={[3, -2, 4]} intensity={0.3} color="#8b5cf6" />

      <Processor mouse={mouse} scrollProgress={scrollProgress} />
      <Particles mouse={mouse} scrollProgress={scrollProgress} />
      <CloudNodes mouse={mouse} />
      <NeuralLinks />

      <Environment preset="night" />
    </>
  );
}

export default function HeroScene({ mouse, scrollProgress }: HeroSceneProps) {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <Scene mouse={mouse} scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
