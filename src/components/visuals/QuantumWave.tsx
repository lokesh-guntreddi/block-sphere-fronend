// src/components/visuals/QuantumWave.tsx
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Mesh } from "three";

const WaveMesh: React.FC = () => {
  const mesh = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.position.y = Math.sin(clock.getElapsedTime() * 2) * 0.5;
      mesh.current.rotation.x += 0.005;
      mesh.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={mesh}>
      <torusKnotGeometry args={[1, 0.3, 128, 16]} />
      <meshStandardMaterial color="cyan" metalness={0.7} roughness={0.2} />
    </mesh>
  );
};

export const QuantumWave: React.FC = () => {
  return (
    <Canvas style={{ height: 400, width: "100%" }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} />
      <WaveMesh />
    </Canvas>
  );
};
export default QuantumWave;