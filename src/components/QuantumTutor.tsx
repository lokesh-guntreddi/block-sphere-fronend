import React, { useEffect, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Line, Text, Environment } from "@react-three/drei";
import * as THREE from "three";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Brain, Lightbulb, Atom } from "lucide-react";
import { cn } from "@/lib/utils";

/* ----------------------------- Types ----------------------------- */

export interface QuantumState {
  qubit: number;
  blochVector: [number, number, number]; // expected in [-1, 1]
  purity: number; // 0..1
  color: string; // CSS color or hex
}

interface QuantumTutorProps {
  quantumStates: QuantumState[];
  entanglementGraph: Record<string, number>; // e.g. { "0-1": 0.72 }
}

/* ------------------------- Helper Functions ---------------------- */

const clampVec3 = (v: [number, number, number], maxLen = 1): [number, number, number] => {
  const [x, y, z] = v;
  const len = Math.hypot(x, y, z);
  if (len === 0) return [0, 0, 0];
  if (len <= maxLen) return v;
  const s = maxLen / len;
  return [x * s, y * s, z * s];
};

const getMetaphorDescription = (state: QuantumState): string => {
  const [x, y, z] = state.blochVector;
  const magnitude = Math.sqrt(x * x + y * y + z * z);

  if (state.purity > 0.9) {
    if (Math.abs(z - 1) < 0.2) return "🔵 Like a perfectly still coin showing heads — crystal clear and stable!";
    if (Math.abs(z + 1) < 0.2) return "🔴 Like a perfectly still coin showing tails — crystal clear and stable!";
    if (Math.abs(x - 1) < 0.2) return "🟢 Like a coin spinning perfectly balanced — equal chance heads or tails!";
    return "✨ Like a magical spinning coin in the air — perfectly quantum and clear!";
  }

  if (state.purity < 0.6) {
    if (magnitude < 0.3) return "🌫️ Like a foggy window — blurry and unsure which state it's in!";
    return "🌀 Like a dizzy dancer — spinning but not sure which way to go!";
  }

  return "🎭 Like a playful actor — mostly knows its role but enjoys some mystery!";
};

const getPurityDescription = (purity: number): string => {
  if (purity > 0.9) return "crystal clear, stable";
  if (purity > 0.7) return "mostly clear, confident";
  if (purity > 0.5) return "somewhat clear, a bit mixed";
  if (purity > 0.3) return "blurry, uncertain";
  return "very noisy, confused";
};

const getEntanglementDescription = (strength: number): string => {
  if (strength > 0.8) return "🤝 Best friends forever — they share everything instantly!";
  if (strength > 0.6) return "👯 Close partners — they dance together in sync!";
  if (strength > 0.4) return "🤝 Good friends — they influence each other's choices!";
  return "👋 Acquaintances — they barely know each other!";
};

/* ------------------------- 3D Sphere View ------------------------ */

const QuantumSphereTutor: React.FC<{ state: QuantumState }> = ({ state }) => {
  const sphereRef = React.useRef<THREE.Mesh>(null);
  const bloch = useMemo(() => clampVec3(state.blochVector, 1), [state.blochVector]);

  useFrame(() => {
    if (sphereRef.current) sphereRef.current.rotation.y += 0.002;
  });

  // Purity heatmap → more mixed = more transparent; pure = brighter glow
  const opacity = 0.2 + (1 - state.purity) * 0.3;
  const glowIntensity = state.purity > 0.8 ? 1 : state.purity > 0.5 ? 0.6 : 0.3;

  return (
    <>
      {/* Main quantum sphere (robust: mesh + sphereGeometry instead of drei<Sphere>) */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial
          color={state.color}
          transparent
          opacity={opacity}
          roughness={0.1}
          metalness={0.2}
          clearcoat={1}
          clearcoatRoughness={0}
          emissive={state.color as any}
          emissiveIntensity={glowIntensity}
        />
      </mesh>

      {/* Bloch vector from origin to state */}
      <Line points={[[0, 0, 0], bloch]} lineWidth={3} color="#FBBF24" />

      {/* Endpoint marker */}
      <mesh position={bloch}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial
          color="#FBBF24"
          emissive="#FBBF24"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>

      {/* Axes */}
      <Line points={[[-1.2, 0, 0], [1.2, 0, 0]]} lineWidth={1} color="#EF4444" />
      <Line points={[[0, -1.2, 0], [0, 1.2, 0]]} lineWidth={1} color="#10B981" />
      <Line points={[[0, 0, -1.2], [0, 0, 1.2]]} lineWidth={1} color="#3B82F6" />

      {/* Basis labels */}
      <Text position={[0, 1.1, 0]} fontSize={0.15} color="#94A3B8">
        |0⟩
      </Text>
      <Text position={[0, -1.1, 0]} fontSize={0.15} color="#94A3B8">
        |1⟩
      </Text>
    </>
  );
};

/* --------------------------- Main UI ----------------------------- */

export const QuantumTutor: React.FC<QuantumTutorProps> = ({
  quantumStates,
  entanglementGraph,
}) => {
  const [currentQubit, setCurrentQubit] = useState(0);
  const [animatedInsights, setAnimatedInsights] = useState<string[]>([]);

  const hasStates = quantumStates && quantumStates.length > 0;
  const safeIndex = hasStates ? Math.min(currentQubit, quantumStates.length - 1) : 0;
  const currentState = hasStates ? quantumStates[safeIndex] : null;

  useEffect(() => {
    const insights: string[] = [
      "Welcome to Quantum Tutor! 🌟",
      "Let's explore these quantum states together!",
      ...(hasStates
        ? quantumStates.map(
            (s, idx) => `Qubit ${idx} is ${getPurityDescription(s.purity)}`
          )
        : ["No quantum states available. Add some qubits to get started!"]),
      ...(entanglementGraph && Object.keys(entanglementGraph).length > 0
        ? Object.entries(entanglementGraph).map(
            ([pair, strength]) => `Qubits ${pair} are ${getEntanglementDescription(strength)}`
          )
        : ["No entanglement connections yet!"]),
    ];

    setAnimatedInsights([]);
    insights.forEach((insight, i) => {
      const t = setTimeout(() => {
        setAnimatedInsights((prev) => [...prev, insight]);
      }, i * 800);
      return () => clearTimeout(t);
    });
  }, [hasStates, quantumStates, entanglementGraph]);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="relative">
            <Atom className="w-10 h-10 text-primary animate-quantum-rotate" />
            <Sparkles className="w-5 h-5 text-secondary absolute -top-1 -right-1 animate-quantum-pulse" />
          </div>
          <h1 className="text-4xl font-bold gradient-text">Quantum Tutor</h1>
        </div>
        <p className="text-muted-foreground text-lg">Making quantum magic easy to understand! ✨</p>
      </div>

      {/* EMPTY STATE */}
      {!currentState && (
        <div className="text-center p-8">
          <div className="bg-muted/50 p-6 rounded-lg max-w-md mx-auto">
            <h3 className="text-lg font-semibold mb-2">No Quantum States Available</h3>
            <p className="text-muted-foreground">
              Add some qubits to your quantum circuit to get started with the Quantum Tutor!
            </p>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      {currentState && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left: 3D Visualization */}
          <Card className="p-6 quantum-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Qubit {safeIndex} in 3D
              </h2>
              <Badge
                variant="outline"
                className={cn(
                  currentState.purity > 0.8
                    ? "bg-green-500/20 text-green-300 border-green-500/30"
                    : currentState.purity > 0.5
                    ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                    : "bg-red-500/20 text-red-300 border-red-500/30"
                )}
              >
                Purity: {(currentState.purity * 100).toFixed(0)}%
              </Badge>
            </div>

            <div className="h-80 rounded-lg overflow-hidden bg-gradient-to-br from-background via-background/95 to-primary/5">
              <Canvas camera={{ position: [3, 2, 3], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <pointLight position={[10, 10, 10]} intensity={1} />

                <QuantumSphereTutor state={currentState} />

                <OrbitControls enablePan enableZoom minDistance={2} maxDistance={6} />
                <Environment preset="sunset" background={false} />
              </Canvas>
            </div>

            {/* Qubit Navigation */}
            <div className="flex gap-2 mt-4 justify-center">
              {quantumStates.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentQubit(idx)}
                  aria-label={`Show qubit ${idx}`}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all",
                    idx === safeIndex
                      ? "bg-primary scale-125"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  )}
                />
              ))}
            </div>
          </Card>

          {/* Right: Insights */}
          <Card className="p-6 quantum-border">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Friendly Explanations</h2>
            </div>

            <ScrollArea className="h-96 pr-4">
              <div className="space-y-4">
                {/* Current Qubit Explanation */}
                <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <h3 className="font-semibold mb-2 text-primary">🔵 Qubit {safeIndex} is like...</h3>
                  <p className="text-sm leading-relaxed">{getMetaphorDescription(currentState)}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Its quantum state is {getPurityDescription(currentState.purity)}.
                  </p>
                </div>

                {/* System Insights */}
                <div className="space-y-3">
                  {animatedInsights.map((insight, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-lg border border-secondary/20 bg-secondary/10 animate-fade-in"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <p className="text-sm leading-relaxed">{insight}</p>
                    </div>
                  ))}
                </div>

                {/* Entanglement Insights */}
                {Object.entries(entanglementGraph).length > 0 && (
                  <div className="p-4 rounded-lg bg-violet-500/10 border border-violet-500/20">
                    <h3 className="font-semibold mb-2 text-violet-300">🌟 Quantum Connections</h3>
                    {Object.entries(entanglementGraph).map(([pair, strength]) => (
                      <div key={pair} className="mb-2 last:mb-0">
                        <p className="text-sm">
                          {getEntanglementDescription(strength)}
                          <Badge
                            variant="outline"
                            className="ml-2 text-xs bg-violet-500/20 text-violet-300 border-violet-500/30"
                          >
                            {pair}
                          </Badge>
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Final Summary */}
                <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border">
                  <h3 className="font-semibold mb-2">🌍 Together, your quantum system...</h3>
                  <p className="text-sm">
                    {quantumStates.every((s) => s.purity > 0.8)
                      ? "looks crystal clear and stable — perfect quantum playground! ✨"
                      : quantumStates.some((s) => s.purity < 0.6)
                      ? "has some noisy friends but is still full of quantum magic! 🌈"
                      : "is playful and quantum-cooperative — great teamwork! 🎯"}
                  </p>
                </div>
              </div>
            </ScrollArea>
          </Card>
        </div>
      )}
    </div>
  );
};
