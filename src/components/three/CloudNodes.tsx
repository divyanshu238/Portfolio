'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const NODE_COUNT = 7;

export default function CloudNodes({ mouse }: { mouse: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    return Array.from({ length: NODE_COUNT }, (_, i) => ({
      orbitRadius: 2.5 + Math.random() * 1.5,
      orbitSpeed: 0.15 + Math.random() * 0.15,
      orbitOffset: (i / NODE_COUNT) * Math.PI * 2,
      yOffset: (Math.random() - 0.5) * 1.5,
      size: 0.06 + Math.random() * 0.06,
      color: ['#3b82f6', '#8b5cf6', '#06b6d4', '#14b8a6', '#ec4899', '#6366f1', '#a855f7'][i],
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    groupRef.current.children.forEach((child, i) => {
      if (i >= NODE_COUNT) return;
      const node = nodes[i];
      const angle = t * node.orbitSpeed + node.orbitOffset;

      child.position.x = Math.cos(angle) * node.orbitRadius;
      child.position.z = Math.sin(angle) * node.orbitRadius;
      child.position.y = node.yOffset + Math.sin(t * 0.5 + i) * 0.3;
    });

    // Subtle mouse influence on group
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.1,
      0.02
    );
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <group key={i}>
          <mesh>
            <sphereGeometry args={[node.size, 16, 16]} />
            <meshPhysicalMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.5}
              metalness={0.5}
              roughness={0.3}
              transparent
              opacity={0.8}
            />
          </mesh>
          {/* Glow halo */}
          <pointLight color={node.color} intensity={0.3} distance={2} />
        </group>
      ))}
    </group>
  );
}
