import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Html } from "@react-three/drei";
import * as THREE from "three";

interface QubitType {
  bloch: [number, number, number];
  purity: number;
}

interface QubitProps {
  qubit: QubitType;
}

const Qubit: React.FC<QubitProps> = ({ qubit }) => {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.01; // slow rotation
    }
  });

  return (
    <group>
      <Sphere args={[0.5, 32, 32]} ref={mesh}>
        <meshStandardMaterial
          color={qubit.purity > 0.8 ? "green" : "red"}
          transparent
          opacity={0.7}
        />
      </Sphere>
      <Html position={[0, 0.7, 0]}>
        <div style={{ color: "white", fontSize: 14 }}>
          Purity: {(qubit.purity * 100).toFixed(0)}%
        </div>
      </Html>
    </group>
  );
};

export const BlochSphere3D: React.FC = () => {
  const qubits: QubitType[] = [
    { bloch: [0.7, 0, 0.7], purity: 0.85 },
    { bloch: [0.3, 0.7, 0.6], purity: 0.6 },
  ];

  return (
    <Canvas style={{ height: 400 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <OrbitControls enableZoom={true} />
      {qubits.map((q, i) => (
        <Qubit key={i} qubit={q} />
      ))}
    </Canvas>
  );
};
