// pages/ExplainPage.jsx
import ExplainPanel from "../components/ExplainPanel";

export default function ExplainPage() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Quantum Tutor – Friendly Explanations</h2>
      <ExplainPanel quantumStates={[]} circuit={[]} />
    </div>
  );
}
