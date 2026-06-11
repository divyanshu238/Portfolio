'use client';

import { useRef, useMemo } from 'react';
import { useFrame, extend } from '@react-three/fiber';
import * as THREE from 'three';

// Extend Three.js line to avoid conflict with SVG line element
extend({ Line_: THREE.Line });

const LINK_COUNT = 12;

export default function NeuralLinks() {
  const groupRef = useRef<THREE.Group>(null);

  const links = useMemo(() => {
    return Array.from({ length: LINK_COUNT }, () => {
      const start = new THREE.Vector3(
        (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 3
      );
      const end = new THREE.Vector3(
        (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 3
      );
      const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
      mid.z += (Math.random() - 0.5) * 2;
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(30);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      return {
        geometry,
        color: Math.random() > 0.5 ? '#3b82f6' : '#8b5cf6',
        speed: 0.5 + Math.random() * 1.5,
        offset: Math.random() * Math.PI * 2,
      };
    });
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      if (i >= LINK_COUNT) return;
      const link = links[i];
      const mesh = child as THREE.Line;
      if (mesh.material && 'opacity' in mesh.material) {
        (mesh.material as THREE.LineBasicMaterial).opacity =
          0.1 + Math.sin(t * link.speed + link.offset) * 0.15;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {links.map((link, i) => (
        <primitive key={i} object={new THREE.Line(link.geometry, new THREE.LineBasicMaterial({
          color: link.color,
          transparent: true,
          opacity: 0.2,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }))} />
      ))}
    </group>
  );
}
