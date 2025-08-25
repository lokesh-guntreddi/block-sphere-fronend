import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Text, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { Card } from '@/components/ui/card';

interface BlochVectorProps {
  vector: [number, number, number];
  color: string;
}

const BlochVector: React.FC<BlochVectorProps> = ({ vector, color }) => {
  const points = useMemo(() => {
    const origin = new THREE.Vector3(0, 0, 0);
    const end = new THREE.Vector3(...vector);
    return [origin, end];
  }, [vector]);

  return (
    <>
      <Line points={points} color={color} lineWidth={3} />
      <mesh position={vector}>
        <coneGeometry args={[0.08, 0.15, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
    </>
  );
};

interface QuantumSphereProps {
  blochVector: [number, number, number];
  purity: number;
}

const QuantumSphere: React.FC<QuantumSphereProps> = ({ blochVector, purity }) => {
  const sphereRef = useRef<THREE.Mesh>(null);
  const gridRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.001;
    }
    if (gridRef.current) {
      gridRef.current.rotation.z += 0.0005;
    }
  });

  // Generate latitude and longitude lines
  const latitudeLines = useMemo(() => {
    const lines = [];
    for (let lat = -80; lat <= 80; lat += 20) {
      const points = [];
      for (let lon = 0; lon <= 360; lon += 10) {
        const phi = (90 - lat) * Math.PI / 180;
        const theta = lon * Math.PI / 180;
        const x = Math.sin(phi) * Math.cos(theta);
        const y = Math.sin(phi) * Math.sin(theta);
        const z = Math.cos(phi);
        points.push(new THREE.Vector3(x, z, y));
      }
      lines.push(points);
    }
    return lines;
  }, []);

  const longitudeLines = useMemo(() => {
    const lines = [];
    for (let lon = 0; lon < 360; lon += 30) {
      const points = [];
      for (let lat = -90; lat <= 90; lat += 10) {
        const phi = (90 - lat) * Math.PI / 180;
        const theta = lon * Math.PI / 180;
        const x = Math.sin(phi) * Math.cos(theta);
        const y = Math.sin(phi) * Math.sin(theta);
        const z = Math.cos(phi);
        points.push(new THREE.Vector3(x, z, y));
      }
      lines.push(points);
    }
    return lines;
  }, []);

  const opacity = 0.15 + (1 - purity) * 0.35;

  return (
    <>
      {/* Main quantum sphere */}
      <Sphere ref={sphereRef} args={[1, 64, 64]}>
        <meshPhysicalMaterial
          color="#60A5FA"
          transparent
          opacity={opacity}
          roughness={0.1}
          metalness={0.3}
          clearcoat={1}
          clearcoatRoughness={0}
          envMapIntensity={1}
          side={THREE.DoubleSide}
        />
      </Sphere>

      {/* Grid lines */}
      <group ref={gridRef}>
        {latitudeLines.map((points, i) => (
          <Line key={`lat-${i}`} points={points} color="#94A3B8" lineWidth={0.5} opacity={0.3} transparent />
        ))}
        {longitudeLines.map((points, i) => (
          <Line key={`lon-${i}`} points={points} color="#94A3B8" lineWidth={0.5} opacity={0.3} transparent />
        ))}
      </group>

      {/* Axes */}
      <Line points={[[-1.5, 0, 0], [1.5, 0, 0]]} color="#EF4444" lineWidth={1} opacity={0.5} transparent />
      <Line points={[[0, -1.5, 0], [0, 1.5, 0]]} color="#10B981" lineWidth={1} opacity={0.5} transparent />
      <Line points={[[0, 0, -1.5], [0, 0, 1.5]]} color="#3B82F6" lineWidth={1} opacity={0.5} transparent />

      {/* Axis labels */}
      <Text position={[1.7, 0, 0]} fontSize={0.2} color="#EF4444">X</Text>
      <Text position={[0, 1.7, 0]} fontSize={0.2} color="#10B981">Z</Text>
      <Text position={[0, 0, 1.7]} fontSize={0.2} color="#3B82F6">Y</Text>

      {/* Basis state labels */}
      <Text position={[0, 1.3, 0]} fontSize={0.15} color="#94A3B8">|0⟩</Text>
      <Text position={[0, -1.3, 0]} fontSize={0.15} color="#94A3B8">|1⟩</Text>
      <Text position={[1.3, 0, 0]} fontSize={0.15} color="#94A3B8">|+⟩</Text>
      <Text position={[-1.3, 0, 0]} fontSize={0.15} color="#94A3B8">|-⟩</Text>

      {/* Bloch vector */}
      <BlochVector vector={blochVector} color="#FBBF24" />

      {/* Quantum state indicator */}
      <mesh position={blochVector}>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshStandardMaterial
          color="#FBBF24"
          emissive="#FBBF24"
          emissiveIntensity={1}
          toneMapped={false}
        />
      </mesh>
    </>
  );
};

interface BlochSphere3DProps {
  qubitId: number;
  blochVector: [number, number, number];
  purity: number;
}

export const BlochSphere3D: React.FC<BlochSphere3DProps> = ({ qubitId, blochVector, purity }) => {
  const color = purity > 0.7 ? 'var(--quantum-pure)' : purity > 0.4 ? 'var(--quantum-mixed)' : 'var(--quantum-entangled)';
  
  return (
    <Card className="quantum-card p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-foreground">Qubit {qubitId}</h3>
        <div className="flex items-center gap-2">
          <div 
            className="w-2 h-2 rounded-full animate-quantum-pulse"
            style={{ backgroundColor: color }}
          />
          <span className="text-xs text-muted-foreground">
            Purity: {(purity * 100).toFixed(0)}%
          </span>
        </div>
      </div>
      
      <div className="relative h-64 rounded-lg overflow-hidden bg-gradient-to-br from-background via-background/95 to-primary/5">
        <Canvas camera={{ position: [3, 2, 3], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#60A5FA" />
          
          <QuantumSphere blochVector={blochVector} purity={purity} />
          
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={2}
            maxDistance={6}
            autoRotate
            autoRotateSpeed={0.5}
          />
          
          <Environment preset="city" background={false} />
        </Canvas>
        
        {/* Overlay gradient for depth */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/20 to-transparent" />
      </div>
      
      <div className="mt-3 flex justify-between text-xs">
        <span className="text-muted-foreground">
          |ψ⟩ = [{blochVector[0].toFixed(2)}, {blochVector[1].toFixed(2)}, {blochVector[2].toFixed(2)}]
        </span>
      </div>
    </Card>
  );
};