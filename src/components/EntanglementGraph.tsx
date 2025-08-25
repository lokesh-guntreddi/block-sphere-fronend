import React, { useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface EntanglementGraphProps {
  entanglementData: { [key: string]: number };
  numQubits: number;
  className?: string;
}

export const EntanglementGraph: React.FC<EntanglementGraphProps> = ({
  entanglementData,
  numQubits,
  className
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Calculate qubit positions in a circle
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.35;

    const qubitPositions: { x: number; y: number }[] = [];
    for (let i = 0; i < numQubits; i++) {
      const angle = (2 * Math.PI * i) / numQubits - Math.PI / 2;
      qubitPositions.push({
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle)
      });
    }

    // Draw entanglement connections
    Object.entries(entanglementData).forEach(([pair, strength]) => {
      const [q1, q2] = pair.split('-').map(Number);
      if (isNaN(q1) || isNaN(q2) || q1 >= numQubits || q2 >= numQubits) return;

      const pos1 = qubitPositions[q1];
      const pos2 = qubitPositions[q2];

      // Draw connection line with gradient
      const gradient = ctx.createLinearGradient(pos1.x, pos1.y, pos2.x, pos2.y);
      gradient.addColorStop(0, `hsla(290, 80%, 65%, ${strength})`);
      gradient.addColorStop(0.5, `hsla(185, 85%, 55%, ${strength})`);
      gradient.addColorStop(1, `hsla(290, 80%, 65%, ${strength})`);

      ctx.strokeStyle = gradient;
      ctx.lineWidth = Math.max(1, strength * 3);
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'hsla(290, 80%, 65%, 0.5)';

      ctx.beginPath();
      ctx.moveTo(pos1.x, pos1.y);
      ctx.lineTo(pos2.x, pos2.y);
      ctx.stroke();
    });

    // Draw qubit nodes
    qubitPositions.forEach((pos, idx) => {
      // Node glow
      const glowGradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 20);
      glowGradient.addColorStop(0, 'hsla(270, 80%, 65%, 0.8)');
      glowGradient.addColorStop(1, 'hsla(270, 80%, 65%, 0)');
      
      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 20, 0, 2 * Math.PI);
      ctx.fill();

      // Node center
      ctx.fillStyle = '#1e1b4b';
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 2;
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#8b5cf6';

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 12, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();

      // Qubit label
      ctx.fillStyle = '#e0e7ff';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowBlur = 0;
      ctx.fillText(`Q${idx}`, pos.x, pos.y);
    });

  }, [entanglementData, numQubits]);

  return (
    <Card className={cn("glass p-6 quantum-border", className)}>
      <div className="space-y-4">
        <h2 className="text-xl font-bold gradient-text">Entanglement Network</h2>
        
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={400}
            height={300}
            className="w-full rounded-lg"
          />
          
          <div className="absolute inset-0 rounded-lg bg-gradient-glow opacity-20 animate-quantum-pulse pointer-events-none" />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="glass-heavy p-2 rounded">
            <span className="text-muted-foreground">Strong: </span>
            <span className="text-quantum-entangled font-mono">&gt; 0.7</span>
          </div>
          <div className="glass-heavy p-2 rounded">
            <span className="text-muted-foreground">Weak: </span>
            <span className="text-secondary font-mono">&lt; 0.3</span>
          </div>
        </div>
      </div>
    </Card>
  );
};