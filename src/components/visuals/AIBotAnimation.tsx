// src/components/visuals/AIBotAnimation.tsx
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Mesh } from "three";

const BotMesh: React.FC = () => {
  const mesh = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.position.y = Math.sin(clock.getElapsedTime()) * 0.3;
      mesh.current.rotation.y += 0.01;
      mesh.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5) * 0.2;
    }
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="magenta" metalness={0.6} roughness={0.2} />
    </mesh>
  );
};

export const AIBotAnimation: React.FC = () => {
  return (
    <Canvas style={{ height: 400, width: "100%" }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} />
      <BotMesh />
    </Canvas>
  );
};
export default AIBotAnimation;