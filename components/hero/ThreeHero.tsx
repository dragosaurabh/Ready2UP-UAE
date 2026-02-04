'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

// Node data interface
interface NodeData {
  id: string;
  position: [number, number, number];
  label: string;
  color: string;
}

// Props interfaces
interface SceneProps {
  reduceMotion: boolean;
  isMobile: boolean;
}

interface ThreeHeroProps {
  enable3D?: boolean;
  className?: string;
}

/**
 * NetworkNode - Interactive floating node with tooltip
 */
function NetworkNode({
  position,
  label,
  color,
  reduceMotion
}: {
  position: [number, number, number];
  label: string;
  color: string;
  reduceMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state) => {
    if (!meshRef.current || reduceMotion) return;

    // Gentle floating animation
    const time = state.clock.getElapsedTime();
    meshRef.current.position.y = position[1] + Math.sin(time * 0.5 + position[0]) * 0.1;

    // Gentle rotation
    meshRef.current.rotation.y += 0.002;
  });

  return (
    <Float
      speed={reduceMotion ? 0 : 1.5}
      rotationIntensity={reduceMotion ? 0 : 0.2}
      floatIntensity={reduceMotion ? 0 : 0.3}
    >
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setClicked(!clicked)}
        scale={hovered ? 1.2 : 1}
      >
        <icosahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.3}
          metalness={0.8}
          roughness={0.2}
        />

        {/* Tooltip on hover/click */}
        {(hovered || clicked) && (
          <Html
            position={[0, 0.3, 0]}
            center
            distanceFactor={8}
            style={{
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            <div className="bg-navy-900/90 backdrop-blur-md text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-premium whitespace-nowrap">
              {label}
            </div>
          </Html>
        )}
      </mesh>
    </Float>
  );
}

/**
 * ConnectionLine - Animated line between nodes
 */
function ConnectionLine({
  start,
  end,
  color = '#6366f1',
  animated = true
}: {
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
  animated?: boolean;
}) {
  const materialRef = useRef<THREE.LineBasicMaterial>(null);

  const points = useMemo(() => {
    return [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  }, [start, end]);

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  useFrame((state) => {
    if (!materialRef.current || !animated) return;
    materialRef.current.opacity = 0.3 + Math.sin(state.clock.getElapsedTime() * 2) * 0.2;
  });

  return (
    <line>
      <bufferGeometry attach="geometry" {...geometry} />
      <lineBasicMaterial
        ref={materialRef}
        attach="material"
        color={color}
        transparent
        opacity={0.3}
        linewidth={2}
      />
    </line>
  );
}

/**
 * CentralGlobe - Main centerpiece
 */
function CentralGlobe({ reduceMotion }: { reduceMotion: boolean }) {
  const globeRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.LineSegments>(null);

  useFrame((state) => {
    if (!globeRef.current || reduceMotion) return;

    // Slow rotation
    globeRef.current.rotation.y += 0.003;
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y += 0.003;
    }
  });

  return (
    <group>
      {/* Main sphere */}
      <mesh ref={globeRef}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#4e46e5"
          emissive="#4e46e5"
          emissiveIntensity={0.2}
          metalness={0.9}
          roughness={0.1}
          wireframe={false}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Wireframe overlay */}
      <lineSegments ref={wireframeRef}>
        <edgesGeometry args={[new THREE.IcosahedronGeometry(1.02, 1)]} />
        <lineBasicMaterial color="#a855f7" transparent opacity={0.4} />
      </lineSegments>

      {/* Inner glow */}
      <mesh scale={0.95}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}

/**
 * Scene - Main 3D composition
 */
function Scene({ reduceMotion, isMobile }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { camera, gl } = useThree();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Node data - network visualization
  const nodes: NodeData[] = useMemo(() => [
    { id: 'web', position: [-1.8, 0.8, -0.5], label: 'Web Dev', color: '#3b82f6' },
    { id: 'seo', position: [1.6, 0.6, 0.3], label: 'SEO', color: '#8b5cf6' },
    { id: 'ai', position: [-1.2, -0.9, 0.8], label: 'AI Automation', color: '#ec4899' },
    { id: 'mobile', position: [1.4, -0.7, -0.6], label: 'Mobile Apps', color: '#06b6d4' },
    { id: 'design', position: [0, 1.5, -0.3], label: 'Design', color: '#a855f7' },
    { id: 'cloud', position: [-1.5, -0.2, -1], label: 'Cloud', color: '#6366f1' },
  ], []);

  // Connections between nodes
  const connections = useMemo(() => [
    { start: nodes[0].position, end: [0, 0, 0] as [number, number, number] },
    { start: nodes[1].position, end: [0, 0, 0] as [number, number, number] },
    { start: nodes[2].position, end: [0, 0, 0] as [number, number, number] },
    { start: nodes[3].position, end: [0, 0, 0] as [number, number, number] },
    { start: nodes[4].position, end: [0, 0, 0] as [number, number, number] },
    { start: nodes[5].position, end: [0, 0, 0] as [number, number, number] },
  ], [nodes]);

  // Entrance animation
  useEffect(() => {
    if (!groupRef.current || reduceMotion) return;

    groupRef.current.scale.set(0.8, 0.8, 0.8);

    // Simple fade-in scale animation
    let start: number | null = null;
    const duration = 1000;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);

      if (groupRef.current) {
        const scale = 0.8 + (0.2 * progress);
        groupRef.current.scale.set(scale, scale, scale);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [reduceMotion]);

  // Parallax camera movement
  useEffect(() => {
    if (isMobile || reduceMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = -(event.clientY / window.innerHeight) * 2 + 1;
      setMousePosition({ x, y });
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isMobile, reduceMotion]);

  // Apply parallax to camera
  useFrame(() => {
    if (isMobile || reduceMotion) return;

    camera.position.x += (mousePosition.x * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (mousePosition.y * 0.3 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      {/* Central globe */}
      <CentralGlobe reduceMotion={reduceMotion} />

      {/* Network nodes */}
      {nodes.map((node) => (
        <NetworkNode
          key={node.id}
          position={node.position}
          label={node.label}
          color={node.color}
          reduceMotion={reduceMotion}
        />
      ))}

      {/* Connection lines */}
      {connections.map((conn, i) => (
        <ConnectionLine
          key={i}
          start={conn.start}
          end={conn.end}
          color={i % 2 === 0 ? '#6366f1' : '#a855f7'}
          animated={!reduceMotion}
        />
      ))}

      {/* Ambient particles */}
      {!isMobile && (
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={50}
              array={new Float32Array(
                Array.from({ length: 50 * 3 }, () => (Math.random() - 0.5) * 8)
              )}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.02}
            color="#a855f7"
            transparent
            opacity={0.6}
            sizeAttenuation
          />
        </points>
      )}
    </group>
  );
}

/**
 * ThreeHero - Main exported component
 */
export default function ThreeHero({
  enable3D = true,
  className = ''
}: ThreeHeroProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [isMobile, setIsMobile] = useState(false);
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    // Detect mobile
    const checkMobile = () => {
      const mobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
      setIsMobile(mobile);

      // Set DPR
      const deviceDpr = typeof window !== 'undefined' ? window.devicePixelRatio : 1;
      setDpr(Math.min(mobile ? 1 : 1.5, deviceDpr));
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!enable3D || (isMobile && !enable3D)) {
    return null;
  }

  return (
    <div
      className={`w-full h-full ${className}`}
      role="img"
      aria-label="3D visualization of digital services and workflow automation"
    >
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 5], fov: 35 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#a855f7" />
        <pointLight position={[5, 5, 2]} intensity={0.2} color="#6366f1" />

        {/* Scene */}
        <Scene reduceMotion={reduceMotion} isMobile={isMobile} />

        {/* Controls - limited movement */}
        {!isMobile && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 3}
            autoRotate={!reduceMotion}
            autoRotateSpeed={0.3}
          />
        )}
      </Canvas>
    </div>
  );
}
