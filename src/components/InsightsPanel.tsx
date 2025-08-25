import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Brain, Lightbulb, AlertCircle, Info, CheckCircle, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Insight {
  type: 'info' | 'warning' | 'success' | 'tip';
  message: string;
  qubitId?: number;
  metric?: string;
}

interface InsightsPanelProps {
  insights: Insight[];
  className?: string;
}

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ insights, className }) => {
  const [animatedInsights, setAnimatedInsights] = useState<Insight[]>([]);
  
  useEffect(() => {
    // Animate insights appearing one by one
    setAnimatedInsights([]);
    insights.forEach((insight, index) => {
      setTimeout(() => {
        setAnimatedInsights(prev => [...prev, insight]);
      }, index * 100);
    });
  }, [insights]);
  
  const getIcon = (type: Insight['type']) => {
    switch (type) {
      case 'info': return Info;
      case 'warning': return AlertCircle;
      case 'success': return CheckCircle;
      case 'tip': return Lightbulb;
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
  
  const getMetricBadge = (metric?: string) => {
    if (!metric) return null;
    const colors: Record<string, string> = {
      purity: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      entanglement: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
      state: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      entropy: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
      coherence: 'bg-green-500/20 text-green-300 border-green-500/30',
      score: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      circuit: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
      analysis: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
    };
    return (
      <Badge 
        variant="outline" 
        className={cn('text-xs border', colors[metric] || 'bg-gray-500/20 text-gray-300')}
      >
        {metric}
      </Badge>
    );
  };

  return (
    <Card className={cn("glass p-6 quantum-border", className)}>
      <div className="flex items-center gap-2 mb-4">
        <div className="relative">
          <Brain className="w-5 h-5 text-primary" />
          <Sparkles className="w-3 h-3 text-secondary absolute -top-1 -right-1 animate-quantum-pulse" />
        </div>
        <h2 className="text-xl font-bold gradient-text">AI Quantum Insights</h2>
      </div>

      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-3">
          {animatedInsights.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Brain className="w-8 h-8 mx-auto mb-2 opacity-50 animate-quantum-pulse" />
              <p className="text-sm">Analyzing quantum states...</p>
              <p className="text-xs mt-1">AI engine processing circuit data</p>
            </div>
          ) : (
            animatedInsights.map((insight, idx) => {
              const Icon = getIcon(insight.type);
              return (
                <div
                  key={idx}
                  className={cn(
                    "flex gap-3 p-3 rounded-lg border transition-all hover:shadow-lg",
                    getColorClass(insight.type),
                    "animate-fade-in"
                  )}
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm leading-relaxed">{insight.message}</p>
                    {(insight.qubitId !== undefined || insight.metric) && (
                      <div className="flex items-center gap-2 mt-1">
                        {insight.qubitId !== undefined && (
                          <Badge variant="outline" className="text-xs">
                            Qubit {insight.qubitId}
                          </Badge>
                        )}
                        {getMetricBadge(insight.metric)}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </Card>
  );
};