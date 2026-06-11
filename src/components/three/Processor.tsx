'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Processor({ mouse, scrollProgress }: { mouse: { x: number; y: number }; scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerGlowRef = useRef<THREE.PointLight>(null);
  const outerGlowRef = useRef<THREE.PointLight>(null);
  const circuitLinesRef = useRef<THREE.Group>(null);

  // Circuit line data
  const circuitLines = useMemo(() => {
    const lines: { points: THREE.Vector3[]; color: string }[] = [];
    for (let i = 0; i < 20; i++) {
      const points: THREE.Vector3[] = [];
      const startX = (Math.random() - 0.5) * 1.6;
      const startY = (Math.random() - 0.5) * 1.6;
      const startZ = (Math.random() - 0.5) * 0.3;
      points.push(new THREE.Vector3(startX, startY, startZ));
      // Create angular circuit paths
      for (let j = 0; j < 3; j++) {
        const last = points[points.length - 1];
        const dir = Math.random() > 0.5;
        points.push(
          new THREE.Vector3(
            dir ? last.x + (Math.random() - 0.5) * 0.4 : last.x,
            dir ? last.y : last.y + (Math.random() - 0.5) * 0.4,
            last.z + (Math.random() - 0.5) * 0.1
          )
        );
      }
      lines.push({
        points,
        color: Math.random() > 0.5 ? '#3b82f6' : '#8b5cf6',
      });
    }
    return lines;
  }, []);

  // Processor edge geometry
  const edgeGeometry = useMemo(() => {
    const geo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 0.4));
    return geo;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;

    // Smooth mouse follow rotation
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.3,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouse.y * 0.2,
      0.05
    );

    // Subtle float
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.1;

    // Scroll-based disassembly
    if (scrollProgress > 0) {
      const s = Math.max(1 - scrollProgress * 2, 0);
      groupRef.current.scale.setScalar(s);
      groupRef.current.rotation.z = scrollProgress * Math.PI * 0.5;
    } else {
      groupRef.current.scale.setScalar(1);
      groupRef.current.rotation.z = 0;
    }

    // Pulsing lights
    if (innerGlowRef.current) {
      innerGlowRef.current.intensity = 1.5 + Math.sin(t * 2) * 0.5;
    }
    if (outerGlowRef.current) {
      outerGlowRef.current.intensity = 0.8 + Math.sin(t * 1.5 + 1) * 0.3;
    }

    // Animate circuit lines
    if (circuitLinesRef.current) {
      circuitLinesRef.current.children.forEach((child, i) => {
        const line = child as THREE.Line;
        if (line.material && 'opacity' in line.material) {
          (line.material as THREE.LineBasicMaterial).opacity =
            0.3 + Math.sin(t * 2 + i * 0.5) * 0.3;
        }
      });
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main processor body — glass effect */}
      <mesh>
        <boxGeometry args={[2, 2, 0.4]} />
        <meshPhysicalMaterial
          color="#0a0f20"
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.6}
          envMapIntensity={2}
        />
      </mesh>

      {/* Glass top surface */}
      <mesh position={[0, 0, 0.21]}>
        <planeGeometry args={[1.9, 1.9]} />
        <meshPhysicalMaterial
          color="#1a1f35"
          metalness={0.5}
          roughness={0.2}
          transparent
          opacity={0.4}
          envMapIntensity={1}
        />
      </mesh>

      {/* Edge wireframe */}
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#3b82f6" transparent opacity={0.4} />
      </lineSegments>

      {/* Circuit lines */}
      <group ref={circuitLinesRef}>
        {circuitLines.map((circuit, i) => {
          const geometry = new THREE.BufferGeometry().setFromPoints(circuit.points);
          return (
            <primitive
              key={i}
              object={new THREE.Line(
                geometry,
                new THREE.LineBasicMaterial({
                  color: circuit.color,
                  transparent: true,
                  opacity: 0.5,
                  linewidth: 1,
                })
              )}
            />
          );
        })}
      </group>

      {/* Center chip */}
      <mesh position={[0, 0, 0.22]}>
        <boxGeometry args={[0.6, 0.6, 0.05]} />
        <meshPhysicalMaterial
          color="#8b5cf6"
          metalness={0.8}
          roughness={0.2}
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Pin rows */}
      {Array.from({ length: 12 }).map((_, i) => (
        <group key={`pin-group-${i}`}>
          <mesh position={[-1.05, -0.85 + i * 0.155, 0]}>
            <boxGeometry args={[0.15, 0.05, 0.08]} />
            <meshStandardMaterial color="#4a5568" metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh position={[1.05, -0.85 + i * 0.155, 0]}>
            <boxGeometry args={[0.15, 0.05, 0.08]} />
            <meshStandardMaterial color="#4a5568" metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh position={[-0.85 + i * 0.155, -1.05, 0]}>
            <boxGeometry args={[0.05, 0.15, 0.08]} />
            <meshStandardMaterial color="#4a5568" metalness={0.9} roughness={0.3} />
          </mesh>
          <mesh position={[-0.85 + i * 0.155, 1.05, 0]}>
            <boxGeometry args={[0.05, 0.15, 0.08]} />
            <meshStandardMaterial color="#4a5568" metalness={0.9} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Inner glow */}
      <pointLight ref={innerGlowRef} color="#8b5cf6" intensity={1.5} distance={3} position={[0, 0, 0.5]} />
      <pointLight ref={outerGlowRef} color="#3b82f6" intensity={0.8} distance={5} position={[0, 0, 1]} />
    </group>
  );
}
