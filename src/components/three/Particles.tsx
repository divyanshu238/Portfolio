'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 600;

export default function Particles({ mouse, scrollProgress }: { mouse: { x: number; y: number }; scrollProgress: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, originalPositions, velocities, sizes } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const originalPositions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      // Distribute in a sphere
      const radius = 3 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      originalPositions[i3] = positions[i3];
      originalPositions[i3 + 1] = positions[i3 + 1];
      originalPositions[i3 + 2] = positions[i3 + 2];

      velocities[i3] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;

      sizes[i] = Math.random() * 3 + 0.5;
    }

    return { positions, originalPositions, velocities, sizes };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, [positions, sizes]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const posArray = posAttr.array as Float32Array;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      // Gentle floating motion
      posArray[i3] = originalPositions[i3] + Math.sin(t * 0.3 + i * 0.1) * 0.2;
      posArray[i3 + 1] = originalPositions[i3 + 1] + Math.cos(t * 0.2 + i * 0.15) * 0.2;
      posArray[i3 + 2] = originalPositions[i3 + 2] + Math.sin(t * 0.25 + i * 0.05) * 0.15;

      // Mouse repulsion
      const dx = posArray[i3] - mouse.x * 3;
      const dy = posArray[i3 + 1] - mouse.y * 3;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 2) {
        const force = (2 - dist) * 0.05;
        posArray[i3] += (dx / dist) * force;
        posArray[i3 + 1] += (dy / dist) * force;
      }

      // Scroll scatter
      if (scrollProgress > 0.1) {
        const scatter = scrollProgress * 3;
        posArray[i3] += Math.sin(i * 1.7) * scatter;
        posArray[i3 + 1] += Math.cos(i * 2.3) * scatter;
        posArray[i3 + 2] += Math.sin(i * 0.9) * scatter;
      }
    }

    posAttr.needsUpdate = true;

    // Slow rotation
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.rotation.x = Math.sin(t * 0.01) * 0.1;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.03}
        color="#6366f1"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
