import React, { useState } from 'react';
import { BlochSphere3D } from '@/components/BlochSphere3D';
import { CircuitInput } from '@/components/CircuitInput';
import { QuantumMetrics } from '@/components/QuantumMetrics';
import { InsightsPanel } from '@/components/InsightsPanel';
import { EntanglementGraph } from '@/components/EntanglementGraph';
import { TimelineControl } from '@/components/TimelineControl';
import { ExportPanel } from '@/components/ExportPanel';
import { QuantumSimulator, SimulationResult } from '@/lib/quantumSimulator';
import { Atom, Sparkles, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Index2 = () => {
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [currentLayer, setCurrentLayer] = useState(0);
  const simulator = new QuantumSimulator();

  const handleSimulate = (circuit: any) => {
    const result = simulator.simulate(circuit);
    setSimulationResult(result);
    setCurrentLayer(0);
  };

  const handleLayerChange = (layer: number) => {
    setCurrentLayer(layer);
    if (simulationResult) {
      // Update displayed states based on timeline layer
      const layerStates = simulationResult.timeline[layer].states;
      setSimulationResult({
        ...simulationResult,
        blochSpheres: layerStates
      });
    }
  };

  // Default demo data for initial display
  const demoResult = simulationResult || {
    blochSpheres: [
      { qubit: 0, blochVector: [0.8, 0.2, 0.5] as [number, number, number], purity: 0.85, densityMatrix: [], color: 'green' },
      { qubit: 1, blochVector: [0.1, 0.9, -0.3] as [number, number, number], purity: 0.65, densityMatrix: [], color: 'blue' },
      { qubit: 2, blochVector: [-0.5, 0.5, 0.7] as [number, number, number], purity: 0.45, densityMatrix: [], color: 'red' }
    ],
    entanglementGraph: { '0-1': 0.8, '1-2': 0.4 },
    timeline: Array(5).fill(null).map((_, i) => ({ layer: i, states: [] })),
    globalScore: 75,
    entropy: 35,
    entanglement: 60,
    coherence: 80,
    insights: [
      { type: 'info' as const, message: 'Ready to analyze quantum circuits. Upload or write your circuit to begin.' },
      { type: 'tip' as const, message: 'Use the timeline controls to visualize state evolution through circuit layers.' }
    ]
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="relative">
            <Atom className="w-10 h-10 text-primary animate-quantum-rotate" />
            <Sparkles className="w-5 h-5 text-secondary absolute -top-1 -right-1 animate-quantum-pulse" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold gradient-text">
            BlochScope
          </h1>
        </div>
        <p className="text-muted-foreground text-lg mb-4">
          See the invisible quantum world, one qubit at a time
        </p>
        <Link to="/quantum-tutor">
          <Button variant="outline" className="gap-2">
            <GraduationCap className="w-4 h-4" />
            Learn with Quantum Tutor
          </Button>
        </Link>
      </header>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Circuit Input */}
        <div className="lg:col-span-1 space-y-6">
          <CircuitInput onSimulate={handleSimulate} />
          <ExportPanel data={demoResult} />
        </div>

        {/* Middle Column - Visualization */}
        <div className="lg:col-span-1 space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {demoResult.blochSpheres.map((sphere) => (
              <BlochSphere3D
                key={sphere.qubit}
                qubitId={sphere.qubit}
                blochVector={sphere.blochVector}
                purity={sphere.purity}
              />
            ))}
          </div>
          
          <TimelineControl
            layers={demoResult.timeline.length}
            currentLayer={currentLayer}
            onLayerChange={handleLayerChange}
          />
        </div>

        {/* Right Column - Metrics & Insights */}
        <div className="lg:col-span-1 space-y-6">
          <EntanglementGraph
            entanglementData={demoResult.entanglementGraph}
            numQubits={demoResult.blochSpheres.length}
          />
          
          <InsightsPanel insights={demoResult.insights} />
        </div>
      </div>

      {/* Bottom Metrics Bar */}
      <div className="mt-8">
        <QuantumMetrics
          globalScore={demoResult.globalScore}
          entropy={demoResult.entropy}
          entanglement={demoResult.entanglement}
          coherence={demoResult.coherence}
        />
      </div>
    </div>
  );
};

export default Index2;