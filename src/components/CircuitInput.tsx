import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Upload, Zap, Code, Grid3x3 } from 'lucide-react';
import { toast } from 'sonner';

interface CircuitInputProps {
  onSimulate: (circuit: any) => void;
}

export const CircuitInput: React.FC<CircuitInputProps> = ({ onSimulate }) => {
  const [circuitCode, setCircuitCode] = useState(`OPENQASM 2.0;
include "qelib1.inc";

qreg q[3];
creg c[3];

h q[0];
cx q[0],q[1];
cx q[1],q[2];`);

  const [selectedGates, setSelectedGates] = useState<string[]>([]);

  const quantumGates = [
    { id: 'h', name: 'H', tooltip: 'Hadamard Gate', color: 'primary' },
    { id: 'x', name: 'X', tooltip: 'Pauli-X Gate', color: 'secondary' },
    { id: 'y', name: 'Y', tooltip: 'Pauli-Y Gate', color: 'secondary' },
    { id: 'z', name: 'Z', tooltip: 'Pauli-Z Gate', color: 'secondary' },
    { id: 'cx', name: 'CX', tooltip: 'CNOT Gate', color: 'accent' },
    { id: 'cz', name: 'CZ', tooltip: 'Controlled-Z', color: 'accent' },
    { id: 's', name: 'S', tooltip: 'S Gate', color: 'primary' },
    { id: 't', name: 'T', tooltip: 'T Gate', color: 'primary' },
  ];

  const presetCircuits = [
    { name: 'Bell State', code: 'h q[0];\ncx q[0],q[1];' },
    { name: 'GHZ State', code: 'h q[0];\ncx q[0],q[1];\ncx q[1],q[2];' },
    { name: 'Quantum Teleportation', code: 'h q[1];\ncx q[1],q[2];\ncx q[0],q[1];\nh q[0];' },
  ];

  const handleSimulate = () => {
    toast.success('Starting quantum simulation...');
    // Parse circuit and simulate
    const circuit = {
      code: circuitCode,
      gates: selectedGates,
      qubits: 3
    };
    onSimulate(circuit);
  };

  const handleGateClick = (gateId: string) => {
    setSelectedGates([...selectedGates, gateId]);
    setCircuitCode(circuitCode + `\n${gateId} q[0];`);
  };

  const loadPreset = (code: string) => {
    setCircuitCode(`OPENQASM 2.0;
include "qelib1.inc";

qreg q[3];
creg c[3];

${code}`);
    toast.success('Preset circuit loaded');
  };

  return (
    <Card className="glass p-6 quantum-border">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold gradient-text">Quantum Circuit</h2>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              className="border-primary/30 hover:bg-primary/10"
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button 
              size="sm"
              onClick={handleSimulate}
              className="bg-gradient-quantum hover:opacity-90"
            >
              <Play className="w-4 h-4 mr-2" />
              Simulate
            </Button>
          </div>
        </div>

        <Tabs defaultValue="code" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted/50">
            <TabsTrigger value="code" className="data-[state=active]:bg-primary/20">
              <Code className="w-4 h-4 mr-2" />
              Code
            </TabsTrigger>
            <TabsTrigger value="visual" className="data-[state=active]:bg-primary/20">
              <Grid3x3 className="w-4 h-4 mr-2" />
              Visual
            </TabsTrigger>
            <TabsTrigger value="presets" className="data-[state=active]:bg-primary/20">
              <Zap className="w-4 h-4 mr-2" />
              Presets
            </TabsTrigger>
          </TabsList>

          <TabsContent value="code" className="mt-4">
            <Textarea
              value={circuitCode}
              onChange={(e) => setCircuitCode(e.target.value)}
              placeholder="Enter QASM code..."
              className="font-mono text-sm bg-input/50 border-border/50 min-h-[300px] text-foreground"
            />
          </TabsContent>

          <TabsContent value="visual" className="mt-4">
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-2">
                {quantumGates.map((gate) => (
                  <Button
                    key={gate.id}
                    variant="outline"
                    size="sm"
                    onClick={() => handleGateClick(gate.id)}
                    className="border-primary/30 hover:bg-primary/10 hover:border-primary/50"
                    title={gate.tooltip}
                  >
                    <span className="font-mono font-bold">{gate.name}</span>
                  </Button>
                ))}
              </div>
              
              <div className="p-4 bg-muted/30 rounded-lg min-h-[200px]">
                <div className="text-xs text-muted-foreground mb-2">Circuit Builder</div>
                <div className="flex flex-wrap gap-2">
                  {selectedGates.map((gate, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-1 bg-primary/20 rounded-md text-sm font-mono animate-quantum-float"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                      {gate}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="presets" className="mt-4">
            <div className="grid gap-3">
              {presetCircuits.map((preset) => (
                <Card
                  key={preset.name}
                  className="glass-heavy p-4 cursor-pointer hover:bg-primary/10 transition-all"
                  onClick={() => loadPreset(preset.code)}
                >
                  <h3 className="font-semibold text-foreground mb-2">{preset.name}</h3>
                  <pre className="text-xs font-mono text-muted-foreground overflow-hidden">
                    {preset.code}
                  </pre>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  );
};