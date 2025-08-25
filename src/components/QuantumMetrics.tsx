import React from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Activity, Atom, Link2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuantumMetricsProps {
  globalScore: number;
  entropy: number;
  entanglement: number;
  coherence: number;
  className?: string;
}

export const QuantumMetrics: React.FC<QuantumMetricsProps> = ({
  globalScore,
  entropy,
  entanglement,
  coherence,
  className
}) => {
  const metrics = [
    {
      label: 'Quantum Score',
      value: globalScore,
      icon: Sparkles,
      color: 'primary',
      gradient: true
    },
    {
      label: 'Entropy',
      value: entropy,
      icon: Activity,
      color: 'secondary'
    },
    {
      label: 'Entanglement',
      value: entanglement,
      icon: Link2,
      color: 'accent'
    },
    {
      label: 'Coherence',
      value: coherence,
      icon: Atom,
      color: 'quantum-pure'
    }
  ];

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", className)}>
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label} className="glass p-4 quantum-border hover:shadow-quantum transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Icon className={cn(
                  "w-4 h-4",
                  metric.gradient ? "text-primary" : `text-${metric.color}`
                )} />
                <span className="text-sm font-medium text-muted-foreground">
                  {metric.label}
                </span>
              </div>
              <span className={cn(
                "text-2xl font-bold",
                metric.gradient ? "gradient-text" : ""
              )}>
                {metric.value}%
              </span>
            </div>
            
            <Progress 
              value={metric.value} 
              className="h-2 bg-muted/50"
            />
            
            <div className="mt-2 text-xs text-muted-foreground">
              {metric.value > 80 ? 'Excellent' : 
               metric.value > 60 ? 'Good' :
               metric.value > 40 ? 'Moderate' : 'Low'}
            </div>
          </Card>
        );
      })}
    </div>
  );
};