import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimelineControlProps {
  layers: number;
  currentLayer: number;
  onLayerChange: (layer: number) => void;
  className?: string;
}

export const TimelineControl: React.FC<TimelineControlProps> = ({
  layers,
  currentLayer,
  onLayerChange,
  className
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      // Start animation
      let layer = currentLayer;
      const interval = setInterval(() => {
        if (layer >= layers - 1) {
          clearInterval(interval);
          setIsPlaying(false);
        } else {
          layer++;
          onLayerChange(layer);
        }
      }, 1000);
    }
  };

  const handleReset = () => {
    onLayerChange(0);
    setIsPlaying(false);
  };

  const handlePrevious = () => {
    if (currentLayer > 0) {
      onLayerChange(currentLayer - 1);
    }
  };

  const handleNext = () => {
    if (currentLayer < layers - 1) {
      onLayerChange(currentLayer + 1);
    }
  };

  return (
    <Card className={cn("glass p-4 quantum-border", className)}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-muted-foreground">Circuit Timeline</h3>
          <span className="text-sm font-mono text-primary">
            Layer {currentLayer + 1}/{layers}
          </span>
        </div>

        <div className="space-y-2">
          <Slider
            value={[currentLayer]}
            onValueChange={([value]) => onLayerChange(value)}
            max={layers - 1}
            step={1}
            className="w-full"
          />

          <div className="flex items-center justify-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={handleReset}
              className="border-primary/30 hover:bg-primary/10"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            
            <Button
              size="icon"
              variant="outline"
              onClick={handlePrevious}
              disabled={currentLayer === 0}
              className="border-primary/30 hover:bg-primary/10"
            >
              <SkipBack className="h-4 w-4" />
            </Button>

            <Button
              size="icon"
              onClick={handlePlayPause}
              className="bg-gradient-quantum hover:opacity-90"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>

            <Button
              size="icon"
              variant="outline"
              onClick={handleNext}
              disabled={currentLayer === layers - 1}
              className="border-primary/30 hover:bg-primary/10"
            >
              <SkipForward className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-1">
          {Array.from({ length: layers }).map((_, idx) => (
            <div
              key={idx}
              className={cn(
                "h-2 rounded-full transition-all cursor-pointer",
                idx <= currentLayer 
                  ? "bg-gradient-quantum shadow-quantum" 
                  : "bg-muted/50"
              )}
              onClick={() => onLayerChange(idx)}
            />
          ))}
        </div>
      </div>
    </Card>
  );
};