// src/components/visuals/CircuitAnimation.tsx
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Mesh } from "three";

const GateMesh: React.FC<{ index: number }> = ({ index }) => {
  const mesh = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.position.y = Math.sin(clock.getElapsedTime() + index) * 0.5;
      mesh.current.rotation.y += 0.02;
    }
  });

  return (
    <mesh position={[index - 1.5, 0, 0]} ref={mesh}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial color={`hsl(${index * 60}, 100%, 50%)`} />
    </mesh>
  );
};

export const CircuitAnimation: React.FC = () => {
  return (
    <Canvas style={{ height: 400, width: "100%" }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} />
      {[0, 1, 2, 3].map((i) => (
        <GateMesh key={i} index={i} />
      ))}
    </Canvas>
  );
};
export default CircuitAnimation;