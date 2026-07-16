import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/*  INDUSTRIAL / TECH THEME — mechanical, precise, NOT a toy.         */
/*  Low opacity, sits BEHIND the headline. Red + steel/amber on black.*/
/* ------------------------------------------------------------------ */

const RED = '#e11d2a';
const STEEL = '#9aa3ad';
const AMBER = '#f5b301';

/* A rotating gear-ring built from a torus + teeth (boxes). */
function GearRing({ radius = 2.2, teeth = 18, color = STEEL, speed = 0.15, tilt = [0, 0, 0] }) {
  const ref = useRef();
  const toothGeo = useMemo(() => new THREE.BoxGeometry(0.22, 0.32, 0.5), []);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.z += d * speed;
  });
  return (
    <group ref={ref} rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.12, 16, 80]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.35} />
      </mesh>
      {Array.from({ length: teeth }).map((_, i) => {
        const a = (i / teeth) * Math.PI * 2;
        return (
          <mesh
            key={i}
            geometry={toothGeo}
            position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}
            rotation={[0, 0, a]}
          >
            <meshStandardMaterial color={color} metalness={0.9} roughness={0.35} />
          </mesh>
        );
      })}
    </group>
  );
}

/* Floating "tech chips" — small extruded plates that drift on scroll. */
function TechField() {
  const group = useRef();
  const items = useMemo(() =>
    Array.from({ length: 22 }).map(() => ({
      pos: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 5 - 2,
      ],
      scale: 0.18 + Math.random() * 0.4,
      color: [STEEL, AMBER, RED][Math.floor(Math.random() * 3)],
      speed: 0.3 + Math.random() * 0.9,
    })), []);

  useFrame(() => {
    if (!group.current) return;
    const s = (window.scrollY || 0) * 0.01;
    group.current.children.forEach((c, i) => {
      const it = items[i];
      c.position.y = it.pos[1] - s * it.speed;
      const range = 16;
      if (c.position.y < -range / 2) c.position.y += range;
      c.rotation.x += 0.003;
      c.rotation.y += 0.004;
    });
  });

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i} position={it.pos} scale={it.scale}>
          <boxGeometry args={[1.4, 0.9, 0.18]} />
          <meshStandardMaterial color={it.color} metalness={0.8} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

/* Central wireframe radar/globe — precise, technical, not cute. */
function RadarCore() {
  const ref = useRef();
  const { pointer } = useThree();
  useFrame((_, d) => {
    if (!ref.current) return;
    ref.current.rotation.y += d * 0.25;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, pointer.y * 0.3, 0.05);
  });
  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.6}>
      <group ref={ref}>
        <mesh>
          <icosahedronGeometry args={[2.4, 1]} />
          <meshBasicMaterial color={RED} wireframe transparent opacity={0.18} />
        </mesh>
        <mesh>
          <torusGeometry args={[2.7, 0.02, 8, 100]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.7, 0.02, 8, 100]} />
          <meshBasicMaterial color={AMBER} transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-5, -3, 2]} intensity={1.2} color={RED} />
      <pointLight position={[4, 3, -3]} intensity={1} color={AMBER} />

      <RadarCore />
      <GearRing radius={3.2} teeth={24} color={STEEL} speed={0.08} tilt={[0.4, 0, 0.2]} />
      <GearRing radius={2.4} teeth={16} color={RED} speed={-0.14} tilt={[-0.3, 0.2, 0]} />
      <TechField />

      <Sparkles count={40} scale={[14, 18, 8]} size={2} speed={0.25} color={AMBER} opacity={0.25} />
    </>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ width: '100%', height: '100%', opacity: 0.5 }}
    >
      <Scene />
    </Canvas>
  );
}
