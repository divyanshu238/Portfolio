'use client';

// ═══════════════════════════════════════════════════════════
// THE COSMOS — one particle field that becomes everything
// Scroll is the timeline. The same 6,500 particles morph
// through eight formations: pulse → synapse → forge →
// machine → waveform → network → galaxy → horizon.
// One draw call. The world never cuts; it transforms.
// ═══════════════════════════════════════════════════════════

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { buildFormations, buildLinks, FORMATION_COLORS, SEGMENTS } from './formations';

export type ProgressRef = { current: number };

const VERTEX = /* glsl */ `
  attribute float aRand;
  uniform float uTime;
  uniform float uSize;
  varying float vTwinkle;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = 0.7 + 0.3 * sin(uTime * (0.5 + aRand * 1.5) + aRand * 50.0);
    vTwinkle = tw;
    gl_PointSize = uSize * (0.5 + aRand) * tw * (12.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  varying float vTwinkle;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.05, d);
    alpha *= alpha * vTwinkle;
    gl_FragColor = vec4(uColor, alpha * 0.85);
  }
`;

function easeInOut(t: number) {
  return t * t * (3 - 2 * t);
}

function Cosmos({ progress, reduced }: { progress: ProgressRef; reduced: boolean }) {
  const count = useMemo(
    () => (typeof window !== 'undefined' && window.innerWidth < 768 ? 3000 : 6500),
    []
  );
  const formations = useMemo(() => buildFormations(count), [count]);
  const links = useMemo(() => buildLinks(formations[1], 220, 1.3, 99), [formations]);
  const positions = useMemo(() => formations[0].slice(), [formations]);
  const rands = useMemo(() => {
    const r = new Float32Array(count);
    for (let i = 0; i < count; i++) r[i] = Math.random();
    return r;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: 3.0 },
          uColor: { value: new THREE.Color(FORMATION_COLORS[0]) },
        },
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const linkMatRef = useRef<THREE.LineBasicMaterial>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const smooth = useRef(0);
  const colA = useMemo(() => new THREE.Color(), []);
  const colB = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock, pointer, camera }) => {
    // Smooth the scroll signal — motion should feel physical, never twitchy
    smooth.current += (progress.current - smooth.current) * 0.06;
    const p = Math.min(Math.max(smooth.current, 0), 0.9999);
    const f = p * SEGMENTS;
    const seg = Math.floor(f);
    const t = easeInOut(f - seg);

    const A = formations[seg];
    const B = formations[seg + 1];
    const pts = pointsRef.current;
    if (pts) {
      const attr = pts.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < arr.length; i++) arr[i] = A[i] + (B[i] - A[i]) * t;
      attr.needsUpdate = true;
    }

    colA.set(FORMATION_COLORS[seg]);
    colB.set(FORMATION_COLORS[seg + 1]);
    (material.uniforms.uColor.value as THREE.Color).copy(colA).lerp(colB, t);
    material.uniforms.uTime.value = reduced ? 0 : clock.elapsedTime;

    // The journey turns as it travels, then settles level for the horizon
    const g = groupRef.current;
    if (g) {
      const spin = reduced ? 0 : clock.elapsedTime * 0.02 * (1 - p);
      const parallax = reduced ? 0 : 1;
      const targetY = Math.sin(p * Math.PI) * 1.2 + spin + pointer.x * 0.1 * parallax;
      const targetX = pointer.y * -0.07 * parallax;
      g.rotation.y += (targetY - g.rotation.y) * 0.05;
      g.rotation.x += (targetX - g.rotation.x) * 0.05;
    }

    // A slow dolly breathes depth into the middle of the journey
    camera.position.z = 10.5 - Math.sin(p * Math.PI) * 1.6;

    // Synapse links appear only while the mind is waking
    if (linkMatRef.current) {
      linkMatRef.current.opacity = Math.max(0, 1 - Math.abs(f - 1) * 1.6) * 0.3;
    }

    // The first pulse — alive, then absorbed into the network
    if (coreRef.current) {
      const k = Math.max(0, 1 - f * 1.4);
      const pulse = reduced ? 1 : 1 + Math.sin(clock.elapsedTime * 2.4) * 0.25;
      coreRef.current.scale.setScalar(0.001 + k * pulse * 0.16);
      (coreRef.current.material as THREE.MeshBasicMaterial).opacity = k;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef} material={material} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aRand" args={[rands, 1]} />
        </bufferGeometry>
      </points>
      {links.length > 0 && (
        <lineSegments frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[links, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            ref={linkMatRef}
            color="#b8a6ff"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>
      )}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color="#bfefff" transparent opacity={1} />
      </mesh>
    </group>
  );
}

export default function CosmosCanvas({ progress }: { progress: ProgressRef }) {
  const reduced = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );
  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 10.5], fov: 55 }}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#020308']} />
        <Cosmos progress={progress} reduced={reduced} />
      </Canvas>
    </div>
  );
}
