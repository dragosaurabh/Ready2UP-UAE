'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { Suspense } from 'react';

/**
 * HeroVisualR3F Component
 * Optional React Three Fiber 3D visual for ServiceHero
 * Dynamically imported to avoid blocking LCP
 */
export default function HeroVisualR3F() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]} // Clamp DPR for performance
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />

          {/* Main distorted sphere */}
          <Sphere args={[1, 64, 64]} scale={2}>
            <MeshDistortMaterial
              color="#6366f1"
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0.2}
              metalness={0.8}
            />
          </Sphere>

          {/* Secondary smaller sphere */}
          <Sphere args={[0.5, 32, 32]} position={[2, 1, -1]} scale={1.2}>
            <MeshDistortMaterial
              color="#a855f7"
              attach="material"
              distort={0.3}
              speed={1.5}
              roughness={0.3}
              metalness={0.6}
            />
          </Sphere>

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
