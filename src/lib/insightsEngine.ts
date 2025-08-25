import { SimulationResult } from './quantumSimulator';

export interface QuantumInsight {
  type: 'info' | 'warning' | 'tip' | 'success';
  message: string;
  qubitId?: number;
  metric?: string;
}

export class InsightsEngine {
  generateInsights(result: SimulationResult): QuantumInsight[] {
    const insights: QuantumInsight[] = [];
    
    // Analyze each qubit's state
    result.blochSpheres.forEach((sphere) => {
      // Purity analysis
      if (sphere.purity > 0.95) {
        insights.push({
          type: 'success',
          message: `Qubit ${sphere.qubit} is in a nearly pure state (purity = ${(sphere.purity * 100).toFixed(1)}%), indicating minimal decoherence.`,
          qubitId: sphere.qubit,
          metric: 'purity'
        });
      } else if (sphere.purity < 0.55) {
        insights.push({
          type: 'warning',
          message: `Qubit ${sphere.qubit} is maximally mixed (purity ≈ ${(sphere.purity * 100).toFixed(1)}%), suggesting strong decoherence or entanglement.`,
          qubitId: sphere.qubit,
          metric: 'purity'
        });
      } else {
        insights.push({
          type: 'info',
          message: `Qubit ${sphere.qubit} shows moderate mixing (purity = ${(sphere.purity * 100).toFixed(1)}%), indicating partial entanglement.`,
          qubitId: sphere.qubit,
          metric: 'purity'
        });
      }
      
      // Bloch vector position analysis
      const [x, y, z] = sphere.blochVector;
      const magnitude = Math.sqrt(x*x + y*y + z*z);
      
      // Check for standard basis states
      if (Math.abs(z - 1) < 0.1 && magnitude > 0.9) {
        insights.push({
          type: 'info',
          message: `Qubit ${sphere.qubit} is near the |0⟩ state (north pole of Bloch sphere).`,
          qubitId: sphere.qubit,
          metric: 'state'
        });
      } else if (Math.abs(z + 1) < 0.1 && magnitude > 0.9) {
        insights.push({
          type: 'info',
          message: `Qubit ${sphere.qubit} is near the |1⟩ state (south pole of Bloch sphere).`,
          qubitId: sphere.qubit,
          metric: 'state'
        });
      } else if (Math.abs(x - 1) < 0.1 && Math.abs(y) < 0.1 && Math.abs(z) < 0.1) {
        insights.push({
          type: 'info',
          message: `Qubit ${sphere.qubit} is near the |+⟩ state (equal superposition with phase 0).`,
          qubitId: sphere.qubit,
          metric: 'state'
        });
      } else if (Math.abs(x + 1) < 0.1 && Math.abs(y) < 0.1 && Math.abs(z) < 0.1) {
        insights.push({
          type: 'info',
          message: `Qubit ${sphere.qubit} is near the |-⟩ state (equal superposition with phase π).`,
          qubitId: sphere.qubit,
          metric: 'state'
        });
      } else if (Math.abs(y - 1) < 0.1 && Math.abs(x) < 0.1 && Math.abs(z) < 0.1) {
        insights.push({
          type: 'info',
          message: `Qubit ${sphere.qubit} is near the |i⟩ state (equal superposition with phase π/2).`,
          qubitId: sphere.qubit,
          metric: 'state'
        });
      } else if (Math.abs(y + 1) < 0.1 && Math.abs(x) < 0.1 && Math.abs(z) < 0.1) {
        insights.push({
          type: 'info',
          message: `Qubit ${sphere.qubit} is near the |-i⟩ state (equal superposition with phase -π/2).`,
          qubitId: sphere.qubit,
          metric: 'state'
        });
      } else if (magnitude < 0.1) {
        insights.push({
          type: 'warning',
          message: `Qubit ${sphere.qubit} is at the center of the Bloch sphere, indicating a maximally mixed state.`,
          qubitId: sphere.qubit,
          metric: 'state'
        });
      } else {
        // General superposition state
        const theta = Math.acos(z / magnitude) * 180 / Math.PI;
        const phi = Math.atan2(y, x) * 180 / Math.PI;
        insights.push({
          type: 'info',
          message: `Qubit ${sphere.qubit} is in a superposition state with Bloch angles θ=${theta.toFixed(1)}°, φ=${phi.toFixed(1)}°.`,
          qubitId: sphere.qubit,
          metric: 'state'
        });
      }
    });
    
    // Analyze entanglement
    Object.entries(result.entanglementGraph).forEach(([pair, strength]) => {
      const [q1, q2] = pair.split('-').map(Number);
      if (strength > 0.8) {
        insights.push({
          type: 'success',
          message: `Qubits ${q1} and ${q2} are strongly entangled (correlation = ${(strength * 100).toFixed(0)}%).`,
          metric: 'entanglement'
        });
      } else if (strength > 0.5) {
        insights.push({
          type: 'info',
          message: `Qubits ${q1} and ${q2} show moderate entanglement (correlation = ${(strength * 100).toFixed(0)}%).`,
          metric: 'entanglement'
        });
      } else if (strength > 0.2) {
        insights.push({
          type: 'info',
          message: `Qubits ${q1} and ${q2} are weakly correlated (correlation = ${(strength * 100).toFixed(0)}%).`,
          metric: 'entanglement'
        });
      }
    });
    
    // Global system analysis
    if (result.entropy > 70) {
      insights.push({
        type: 'warning',
        message: `High system entropy (${result.entropy}%) indicates significant quantum decoherence across the circuit.`,
        metric: 'entropy'
      });
    } else if (result.entropy < 30) {
      insights.push({
        type: 'success',
        message: `Low system entropy (${result.entropy}%) suggests the quantum states are well-preserved.`,
        metric: 'entropy'
      });
    }
    
    if (result.coherence > 80) {
      insights.push({
        type: 'success',
        message: `Excellent quantum coherence (${result.coherence}%) - the system maintains quantum properties effectively.`,
        metric: 'coherence'
      });
    } else if (result.coherence < 40) {
      insights.push({
        type: 'warning',
        message: `Low coherence (${result.coherence}%) detected - consider shorter circuits or error correction.`,
        metric: 'coherence'
      });
    }
    
    // Circuit complexity insights
    if (result.timeline.length > 10) {
      insights.push({
        type: 'tip',
        message: `Circuit has ${result.timeline.length} layers. Consider optimization to reduce depth for better coherence on real hardware.`,
        metric: 'circuit'
      });
    }
    
    // Overall quantum score interpretation
    if (result.globalScore > 85) {
      insights.push({
        type: 'success',
        message: `Outstanding quantum score (${result.globalScore}/100)! The circuit exhibits strong quantum behavior with minimal decoherence.`,
        metric: 'score'
      });
    } else if (result.globalScore > 70) {
      insights.push({
        type: 'info',
        message: `Good quantum score (${result.globalScore}/100). The circuit maintains quantum properties well.`,
        metric: 'score'
      });
    } else if (result.globalScore > 50) {
      insights.push({
        type: 'info',
        message: `Moderate quantum score (${result.globalScore}/100). Some quantum properties are preserved but with notable decoherence.`,
        metric: 'score'
      });
    } else {
      insights.push({
        type: 'warning',
        message: `Low quantum score (${result.globalScore}/100). Consider circuit optimization or error mitigation strategies.`,
        metric: 'score'
      });
    }
    
    // Add tips based on the analysis
    const hasHighEntanglement = Object.values(result.entanglementGraph).some(v => v > 0.7);
    const hasLowPurity = result.blochSpheres.some(s => s.purity < 0.6);
    
    if (hasHighEntanglement && hasLowPurity) {
      insights.push({
        type: 'tip',
        message: 'High entanglement with low purity suggests successful quantum correlation. This is typical for algorithms like quantum teleportation or QAOA.',
        metric: 'analysis'
      });
    }
    
    if (result.blochSpheres.every(s => s.purity > 0.9)) {
      insights.push({
        type: 'tip',
        message: 'All qubits show high purity. Consider adding entangling gates if quantum correlation is desired.',
        metric: 'analysis'
      });
    }
    
    return insights;
  }
  
  // Generate natural language summary
  generateSummary(result: SimulationResult): string {
    const numQubits = result.blochSpheres.length;
    const avgPurity = result.blochSpheres.reduce((sum, s) => sum + s.purity, 0) / numQubits;
    const numEntangled = Object.values(result.entanglementGraph).filter(v => v > 0.5).length;
    
    let summary = `Circuit analysis for ${numQubits} qubit${numQubits > 1 ? 's' : ''}: `;
    
    if (avgPurity > 0.8) {
      summary += 'The system maintains high quantum purity. ';
    } else if (avgPurity > 0.6) {
      summary += 'The system shows moderate quantum mixing. ';
    } else {
      summary += 'Significant quantum decoherence detected. ';
    }
    
    if (numEntangled > 0) {
      summary += `Found ${numEntangled} entangled qubit pair${numEntangled > 1 ? 's' : ''}. `;
    } else {
      summary += 'No significant entanglement detected. ';
    }
    
    if (result.globalScore > 75) {
      summary += 'Overall, the circuit exhibits excellent quantum behavior.';
    } else if (result.globalScore > 50) {
      summary += 'The circuit shows typical quantum behavior with room for optimization.';
    } else {
      summary += 'Consider circuit optimization to improve quantum performance.';
    }
    
    return summary;
  }
}