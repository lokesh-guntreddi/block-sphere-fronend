import React from 'react';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Brain, Lightbulb, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Insight {
  type: 'info' | 'warning' | 'success' | 'tip';
  message: string;
}

interface InsightsPanelProps {
  insights: Insight[];
  className?: string;
}

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ insights, className }) => {
  const getIcon = (type: Insight['type']) => {
    switch (type) {
      case 'info': return Info;
      case 'warning': return AlertCircle;
      case 'success': return Lightbulb;
      case 'tip': return Brain;
    }
  };

  const getColorClass = (type: Insight['type']) => {
    switch (type) {
      case 'info': return 'text-secondary border-secondary/30 bg-secondary/10';
      case 'warning': return 'text-quantum-mixed border-quantum-mixed/30 bg-quantum-mixed/10';
      case 'success': return 'text-quantum-pure border-quantum-pure/30 bg-quantum-pure/10';
      case 'tip': return 'text-primary border-primary/30 bg-primary/10';
    }
  };

  return (
    <Card className={cn("glass p-6 quantum-border", className)}>
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-bold gradient-text">Quantum Insights</h2>
      </div>

      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-3">
          {insights.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Run a simulation to see quantum insights
            </div>
          ) : (
            insights.map((insight, idx) => {
              const Icon = getIcon(insight.type);
              return (
                <div
                  key={idx}
                  className={cn(
                    "flex gap-3 p-3 rounded-lg border transition-all hover:shadow-lg",
                    getColorClass(insight.type),
                    "animate-quantum-float"
                  )}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p className="text-sm leading-relaxed">{insight.message}</p>
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </Card>
  );
};