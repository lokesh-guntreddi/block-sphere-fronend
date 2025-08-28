import React, { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Sparkles, Bot, User } from "lucide-react";

export default function ExplainPanel({ apiBase = "https://block-sphere-backend-2.onrender.com" }) {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "👋 Hi, I’m your Quantum Tutor! Ask me anything about qubits, Bloch spheres, or superposition." }
  ]);
  const [input, setInput] = useState("");

  const suggestedQuestions = [
    "What is a qubit?",
    "Explain the Bloch sphere like I’m 10",
    "What does superposition mean?",
  ];

  async function sendMessage(question) {
    if (!question.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${apiBase}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });

      const data = await res.json();
      setMessages((prev) => [...prev, { role: "bot", text: data.answer || "⚠️ Tutor got stuck, try again!" }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { role: "bot", text: "⚠️ Something went wrong. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      className="glass-heavy quantum-border rounded-2xl shadow-quantum p-6 max-w-xl mx-auto mt-8 flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Sparkles className="text-primary w-6 h-6 animate-pulse" />
        <h2 className="text-xl font-bold gradient-text">Quantum Tutor Chatbot</h2>
      </div>

      {/* Suggested Questions */}
      <div className="flex flex-wrap gap-2 mb-4">
        {suggestedQuestions.map((q, i) => (
          <button
            key={i}
            onClick={() => sendMessage(q)}
            className="px-3 py-1 rounded-full bg-gradient-to-r from-primary/70 to-secondary/70 text-sm text-white shadow hover:opacity-90"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4 max-h-96 pr-2">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex items-start gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "bot" && <Bot className="w-5 h-5 mt-1 text-primary" />}
            <div
              className={`px-3 py-2 rounded-xl max-w-[75%] ${
                msg.role === "user" ? "bg-primary text-white self-end" : "bg-muted text-foreground"
              }`}
            >
              {msg.text}
            </div>
            {msg.role === "user" && <User className="w-5 h-5 mt-1 text-secondary" />}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="animate-spin w-4 h-4" /> Tutor is thinking...
          </div>
        )}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex gap-2"
      >
        <input
  type="text"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  placeholder="Ask your own question..."
  style={{ color: 'black' }}
  className="flex-1 rounded-xl border px-3 py-2"
/>
        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </motion.div>
  );
}
