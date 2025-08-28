// src/components/sections/Landing.tsx
import { motion } from "framer-motion";
import QuantumWave from "../visuals/QuantumWave"; // Three.js canvas

export default function Landing() {
  return (
    <section className="relative h-screen flex items-center justify-center text-white">
      <QuantumWave /> {/* Background Animation */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 text-center"
      >
        <h1 className="text-5xl font-bold">Quantum Vision Tool</h1>
        <p className="mt-4 text-lg">
          Explore qubits, circuits, and entanglement — step by step.
        </p>
      </motion.div>
    </section>
  );
}
