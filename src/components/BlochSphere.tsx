import React, { useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface BlochSphereProps {
  qubitId: number;
  blochVector: [number, number, number];
  purity: number;
  label?: string;
  className?: string;
}

export const BlochSphere: React.FC<BlochSphereProps> = ({
  qubitId,
  blochVector,
  purity,
  label,
  className
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [x, y, z] = blochVector;
  
  // Determine state color based on purity
  const getStateColor = () => {
    if (purity > 0.9) return 'quantum-pure';
    if (purity < 0.6) return 'quantum-mixed';
    return 'secondary';
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.35;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw sphere outline with glow
    ctx.strokeStyle = '#8b5cf6';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#8b5cf6';
    
    // Main sphere
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Equator
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, radius, radius * 0.3, 0, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Meridian
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, radius * 0.3, radius, 0, 0, Math.PI);
    ctx.stroke();
    
    // Draw axes
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 1;
    ctx.shadowBlur = 0;
    ctx.setLineDash([5, 5]);
    
    // X-axis
    ctx.beginPath();
    ctx.moveTo(centerX - radius * 1.2, centerY);
    ctx.lineTo(centerX + radius * 1.2, centerY);
    ctx.stroke();
    
    // Y-axis
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - radius * 1.2);
    ctx.lineTo(centerX, centerY + radius * 1.2);
    ctx.stroke();
    
    // Draw Bloch vector
    ctx.setLineDash([]);
    const vectorEndX = centerX + x * radius * 0.8;
    const vectorEndY = centerY - z * radius * 0.8;
    
    // Vector gradient
    const gradient = ctx.createLinearGradient(centerX, centerY, vectorEndX, vectorEndY);
    gradient.addColorStop(0, '#8b5cf6');
    gradient.addColorStop(1, '#06b6d4');
    
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 3;
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#06b6d4';
    
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(vectorEndX, vectorEndY);
    ctx.stroke();
    
    // Arrow head
    const angle = Math.atan2(vectorEndY - centerY, vectorEndX - centerX);
    const arrowLength = 10;
    
    ctx.beginPath();
    ctx.moveTo(vectorEndX, vectorEndY);
    ctx.lineTo(
      vectorEndX - arrowLength * Math.cos(angle - Math.PI / 6),
      vectorEndY - arrowLength * Math.sin(angle - Math.PI / 6)
    );
    ctx.moveTo(vectorEndX, vectorEndY);
    ctx.lineTo(
      vectorEndX - arrowLength * Math.cos(angle + Math.PI / 6),
      vectorEndY - arrowLength * Math.sin(angle + Math.PI / 6)
    );
    ctx.stroke();
    
    // Draw state point
    ctx.fillStyle = purity > 0.9 ? '#10b981' : purity < 0.6 ? '#ef4444' : '#06b6d4';
    ctx.shadowBlur = 20;
    ctx.shadowColor = ctx.fillStyle;
    ctx.beginPath();
    ctx.arc(vectorEndX, vectorEndY, 6, 0, 2 * Math.PI);
    ctx.fill();
    
  }, [blochVector, purity]);

  return (
    <Card className={cn("glass p-4 quantum-border", className)}>
      <div className="flex flex-col items-center space-y-3">
        <div className="flex items-center justify-between w-full">
          <h3 className="text-sm font-medium text-muted-foreground">
            {label || `Qubit ${qubitId}`}
          </h3>
          <div className={cn(
            "px-2 py-1 rounded-full text-xs font-medium",
            purity > 0.9 ? "bg-quantum-pure/20 text-quantum-pure" :
            purity < 0.6 ? "bg-quantum-mixed/20 text-quantum-mixed" :
            "bg-secondary/20 text-secondary"
          )}>
            {(purity * 100).toFixed(0)}% Pure
          </div>
        </div>
        
        <div className="relative">
          <canvas
            ref={canvasRef}
            width={200}
            height={200}
            className="rounded-lg"
          />
          
          {/* Quantum glow effect */}
          <div className="absolute inset-0 rounded-lg bg-gradient-glow opacity-30 animate-quantum-pulse pointer-events-none" />
        </div>
        
        <div className="grid grid-cols-3 gap-2 w-full text-xs">
          <div className="text-center">
            <div className="text-muted-foreground">X</div>
            <div className="font-mono text-foreground">{x.toFixed(3)}</div>
          </div>
          <div className="text-center">
            <div className="text-muted-foreground">Y</div>
            <div className="font-mono text-foreground">{y.toFixed(3)}</div>
          </div>
          <div className="text-center">
            <div className="text-muted-foreground">Z</div>
            <div className="font-mono text-foreground">{z.toFixed(3)}</div>
          </div>
        </div>
      </div>
    </Card>
  );
};