// 
import React from 'react';
import { Card } from '@/components/ui/card';

interface ExportPanelProps {
  className?: string;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ className }) => {
  return (
    <Card className={`p-4 ${className || ''}`}>
      <h3 className="text-sm font-medium">Basic Box</h3>
      <p className="text-muted-foreground text-xs">
        Content goes here...
      </p>
    </Card>
  );
};
