// src/components/visuals/EntanglementGraph.tsx
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Vector3 } from "three";

const Node: React.FC<{ position: Vector3 }> = ({ position }) => (
  <mesh position={position}>
    <sphereGeometry args={[0.1, 32, 32]} />
    <meshStandardMaterial color="orange" />
  </mesh>
);

const Graph: React.FC = () => {
  const angleRef = useRef(0);
  const nodes = [
    new Vector3(1, 0, 0),
    new Vector3(-1, 0, 0),
    new Vector3(0, 1, 0),
    new Vector3(0, -1, 0),
  ];

  useFrame(() => {
    angleRef.current += 0.01;
    nodes.forEach((v, i) => {
      v.x = Math.cos(angleRef.current + i) * 1;
      v.z = Math.sin(angleRef.current + i) * 1;
    });
  });

  return (
    <>
      {nodes.map((pos, i) => (
        <Node key={i} position={pos} />
      ))}
    </>
  );
};

export const EntanglementGraph: React.FC = () => (
  <Canvas style={{ height: 400, width: "100%" }}>
    <ambientLight intensity={0.5} />
    <pointLight position={[5, 5, 5]} />
    <Graph />
  </Canvas>
);
export default EntanglementGraph;