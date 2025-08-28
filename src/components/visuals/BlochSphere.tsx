// src/components/visuals/BlochSphere.tsx
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Mesh } from "three";

interface BlochSphereProps {
  purity?: number; // 0 = mixed (red), 1 = pure (green)
}

const SphereMesh: React.FC<BlochSphereProps> = ({ purity = 1 }) => {
  const mesh = useRef<Mesh>(null);

  useFrame(() => {
    if (mesh.current) mesh.current.rotation.y += 0.01;
  });

  const color = purity > 0.8 ? "limegreen" : "red";

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial color={color} transparent opacity={0.8} />
    </mesh>
  );
};

export const BlochSphere: React.FC<BlochSphereProps> = ({ purity }) => {
  return (
    <Canvas style={{ height: 400, width: "100%" }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} />
      <SphereMesh purity={purity} />
    </Canvas>
  );
};
export default BlochSphere;