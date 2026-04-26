'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

function FloatingBook() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Book Cover */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[3, 4, 0.4]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.4} metalness={0.2} transparent opacity={0.8} />
        </mesh>
        
        {/* Pages inside */}
        <mesh position={[0.1, 0, 0]}>
          <boxGeometry args={[2.8, 3.8, 0.42]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.9} />
        </mesh>

        {/* Floating elements resembling pages/cards coming out */}
        {[...Array(5)].map((_, i) => (
          <mesh key={i} position={[Math.random() * 2 - 1, Math.random() * 3 + 1, Math.random() * 2 - 1]} rotation={[Math.random(), Math.random(), Math.random()]}>
            <planeGeometry args={[0.5, 0.7]} />
            <meshStandardMaterial color="#60a5fa" transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" castShadow />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#3b82f6" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#8b5cf6" />
      
      <FloatingBook />
      <Stars radius={50} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
    </>
  );
}

export default function BookBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-slate-950">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]} performance={{ min: 0.5 }}>
        <Scene />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 pointer-events-none" />
    </div>
  );
}
