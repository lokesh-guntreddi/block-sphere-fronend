// pages/Index.jsx
import { motion } from "framer-motion";
import BackgroundVideo from "../components/BackgroundVideo";
// import QuantumBackground from "../components/QuantumBackground"; // use instead of video if you prefer

const sections = [
  {
    title: "🌌 Welcome to Quantum Tutor",
    text: "An interactive platform to learn quantum computing through visualization, AI assistance, and simulations.",
  },
  {
    title: "⚛️ Explore Qubits",
    text: "Visualize qubits on the Bloch sphere. Rotate, interact, and understand their states.",
  },
  {
    title: "🧩 Build Circuits",
    text: "Drag & drop gates or upload QASM to see how circuits evolve.",
  },
  {
    title: "🤖 AI Tutor",
    text: "Ask natural questions like 'Why did qubit 1 become entangled?' and get human-friendly answers.",
  },
  {
    title: "📊 Entanglement Insights",
    text: "Interactive dashboards reveal purity, entanglement graphs, and quantum correlations.",
  },
  {
    title: "🎮 Gamified Learning",
    text: "Predict outcomes, test your intuition, and level up your quantum skills.",
  },
];

export default function Index() {
  return (
    <div className="relative w-full h-screen overflow-y-scroll snap-y snap-mandatory">
      {/* Background */}
      <BackgroundVideo />
      {/* <QuantumBackground /> */}

      {/* Sections */}
      {sections.map((sec, i) => (
        <motion.section
          key={i}
          className="h-screen flex flex-col justify-center items-center text-center px-6 text-white snap-start"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1 className="text-4xl md:text-6xl font-bold mb-6">
            {sec.title}
          </motion.h1>
          <motion.p className="text-lg md:text-2xl max-w-3xl">
            {sec.text}
          </motion.p>
        </motion.section>
      ))}
    </div>
  );
}
