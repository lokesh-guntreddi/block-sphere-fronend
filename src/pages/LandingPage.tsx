import React from "react";
import { motion } from "framer-motion";
import QuantumWave from "../components/visuals/QuantumWave";
import BlochSphere from "../components/visuals/BlochSphere";
import AIBotAnimation from "../components/visuals/AIBotAnimation";
import EntanglementGraph from "../components/visuals/EntanglementGraph";
import CircuitAnimation from "../components/visuals/CircuitAnimation";
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div style={{ overflowY: "auto", scrollBehavior: "smooth" }}>
      {/* Hero Section */}
      <motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900 text-white p-10"
>
  <h1 className="text-5xl font-extrabold mb-6 text-center">
    Welcome to <span className="text-yellow-400">QuantumLens</span>
  </h1>

  <p className="text-xl max-w-3xl text-center mb-10">
    Explore the magic of quantum computing! Learn about qubits, Bloch spheres, entanglement, and quantum circuits visually.
  </p>



  <Link to="/home" className="mt-2">
    <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-6 rounded-xl transition duration-300">
      Explore Bloch Sphere Visualizer
    </button>
  </Link>

  <QuantumWave />
</motion.section>


      {/* AI Tutor */}
      <motion.section
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-purple-900 to-indigo-900 text-white p-10"
      >
        <h2 className="text-4xl font-bold mb-6">AI-Assisted Quantum Tutor</h2>
        <p className="max-w-2xl text-center mb-10">
          Ask your questions and get natural-language explanations about qubits, entanglement, and circuits!
        </p>
        <AIBotAnimation />
      </motion.section>

      {/* Entanglement Graph */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center justify-center min-h-screen bg-black/90 text-white p-10"
      >
        <h2 className="text-4xl font-bold mb-6">Entanglement Dashboard</h2>
        <p className="max-w-2xl text-center mb-10">
          Visualize how qubits are entangled in a network. Click a qubit to see its strongest entanglements!
        </p>
        <EntanglementGraph
          qubits={[{ x: 0, y: 0, z: 0 }, { x: 1, y: 1, z: 0 }, { x: -1, y: 1, z: 0 }]}
          edges={[[0, 1], [1, 2]]}
        />
      </motion.section>

      {/* Circuit Animation */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900 text-white p-10"
      >
        <h2 className="text-4xl font-bold mb-6">Circuit-to-Bloch Animation</h2>
        <p className="max-w-2xl text-center mb-10">
          Watch how your quantum circuits affect qubits! Step by step, gates transform states and Bloch vectors move in real time.
        </p>
        <CircuitAnimation
          steps={[
            { qubits: [{ x: 0, y: 0, z: 1 }, { x: 0, y: 1, z: 0 }] },
            { qubits: [{ x: 1, y: 0, z: 0 }, { x: 0.7, y: 0.7, z: 0 }] },
          ]}
        />
      </motion.section>

      {/* Footer */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="flex flex-col items-center justify-center min-h-40 bg-black text-white p-10"
      >
        <p>© 2025 QuantumLens | Explore, Learn, Visualize</p>
      </motion.section>
    </div>
  );
}
