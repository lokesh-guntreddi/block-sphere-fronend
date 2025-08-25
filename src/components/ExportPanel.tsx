import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Share2, FileJson, FileText, Image } from 'lucide-react';
import { toast } from 'sonner';

interface ExportPanelProps {
  data: any;
  className?: string;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ data, className }) => {
  const handleExport = (format: string) => {
    switch (format) {
      case 'json':
        const jsonBlob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        downloadFile(jsonBlob, 'blochscope-results.json');
        toast.success('Exported as JSON');
        break;
      
      case 'csv':
        const csvContent = convertToCSV(data);
        const csvBlob = new Blob([csvContent], { type: 'text/csv' });
        downloadFile(csvBlob, 'blochscope-results.csv');
        toast.success('Exported as CSV');
        break;
      
      case 'png':
        toast.info('Image export coming soon!');
        break;
      
      default:
        break;
    }
  };

  const downloadFile = (blob: Blob, filename: string) => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const convertToCSV = (data: any) => {
    const headers = ['Qubit', 'X', 'Y', 'Z', 'Purity'];
    const rows = data.blochSpheres?.map((sphere: any) => 
      [sphere.qubit, ...sphere.blochVector, sphere.purity].join(',')
    ) || [];
    return [headers.join(','), ...rows].join('\n');
  };

  const exportOptions = [
    { id: 'json', label: 'JSON', icon: FileJson, color: 'primary' },
    { id: 'csv', label: 'CSV', icon: FileText, color: 'secondary' },
    { id: 'png', label: 'Image', icon: Image, color: 'accent' },
  ];

  return (
    <Card className={`glass p-4 quantum-border ${className || ''}`}>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-muted-foreground">Export Results</h3>
          <Share2 className="w-4 h-4 text-primary" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {exportOptions.map((option) => {
            const Icon = option.icon;
            return (
              <Button
                key={option.id}
                variant="outline"
                size="sm"
                onClick={() => handleExport(option.id)}
                className="border-primary/30 hover:bg-primary/10 flex flex-col gap-1 h-auto py-3"
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs">{option.label}</span>
              </Button>
            );
          })}
        </div>

        <Button 
          className="w-full bg-gradient-quantum hover:opacity-90"
          size="sm"
        >
          <Download className="w-4 h-4 mr-2" />
          Download All
        </Button>
      </div>
    </Card>
  );
};