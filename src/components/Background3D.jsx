import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';

const FloatingOrb = ({ position, color, size, speed }) => {
  const mesh = useRef(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mesh.current.position.y = position[1] + Math.sin(t * speed) * 0.5;
    mesh.current.position.x = position[0] + Math.cos(t * speed * 0.5) * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <Sphere ref={mesh} position={position} args={[size, 64, 64]}>
        <MeshDistortMaterial
          color={color}
          speed={speed}
          distort={0.4}
          transparent
          opacity={0.15}
        />
      </Sphere>
    </Float>
  );
};

export const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        
        <FloatingOrb position={[-5, 4, -2]} color="#00FFBF" size={3} speed={0.5} />
        <FloatingOrb position={[6, -3, -4]} color="#6A5ACD" size={4} speed={0.3} />
        <FloatingOrb position={[0, 0, -8]} color="#1F305E" size={5} speed={0.2} />
      </Canvas>
      <div className="absolute inset-0 bg-bg-dark/20 backdrop-blur-[150px]"></div>
    </div>
  );
};
