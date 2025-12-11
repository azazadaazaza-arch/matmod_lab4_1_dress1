import { Download } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";

interface DownloadControlsProps {
  onDownload: (format: "png" | "jpg", quality: number) => void;
}

export function DownloadControls({ onDownload }: DownloadControlsProps) {
  const [format, setFormat] = useState<"png" | "jpg">("png");
  const [quality, setQuality] = useState(0.95);

  const handleDownload = () => {
    onDownload(format, quality);
  };

  return (
    <div className="space-y-6 pt-6 border-t">
      <h2 className="text-lg font-semibold">Download</h2>
      
      <div className="space-y-4">
        <Label className="text-sm font-medium">Format</Label>
        <RadioGroup value={format} onValueChange={(v) => setFormat(v as "png" | "jpg")}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="png" id="png" data-testid="radio-png" />
            <Label htmlFor="png" className="font-normal cursor-pointer">
              PNG (Lossless)
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="jpg" id="jpg" data-testid="radio-jpg" />
            <Label htmlFor="jpg" className="font-normal cursor-pointer">
              JPG (Smaller file)
            </Label>
          </div>
        </RadioGroup>
      </div>

      {format === "jpg" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">Quality</Label>
            <span className="text-sm font-mono text-muted-foreground" data-testid="text-quality-value">
              {Math.round(quality * 100)}%
            </span>
          </div>
          <Slider
            min={0.5}
            max={1.0}
            step={0.05}
            value={[quality]}
            onValueChange={(values) => setQuality(values[0])}
            data-testid="slider-quality"
          />
        </div>
      )}

      <Button
        className="w-full"
        onClick={handleDownload}
        data-testid="button-download"
      >
        <Download className="h-4 w-4 mr-2" />
        Download Image
      </Button>
    </div>
  );
}
