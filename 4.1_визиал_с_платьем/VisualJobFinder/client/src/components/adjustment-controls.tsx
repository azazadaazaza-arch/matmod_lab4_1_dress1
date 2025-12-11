import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import type { ImageAdjustment } from "@shared/schema";

interface AdjustmentControlsProps {
  adjustments: ImageAdjustment;
  onAdjustmentChange: (key: keyof ImageAdjustment, value: number) => void;
  onReset: () => void;
}

const controls = [
  {
    key: "blueBalance" as const,
    label: "Blue Balance",
    min: 0.5,
    max: 2.0,
    step: 0.1,
    default: 1.0,
  },
  {
    key: "goldTone" as const,
    label: "Gold Tone",
    min: 0.5,
    max: 2.0,
    step: 0.1,
    default: 1.0,
  },
  {
    key: "brightness" as const,
    label: "Brightness",
    min: 0.5,
    max: 1.5,
    step: 0.05,
    default: 1.0,
  },
  {
    key: "saturation" as const,
    label: "Saturation",
    min: 0.5,
    max: 2.0,
    step: 0.1,
    default: 1.0,
  },
  {
    key: "contrast" as const,
    label: "Contrast",
    min: 0.5,
    max: 2.0,
    step: 0.1,
    default: 1.0,
  },
];

export function AdjustmentControls({
  adjustments,
  onAdjustmentChange,
  onReset,
}: AdjustmentControlsProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Adjustments</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          data-testid="button-reset-all"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset All
        </Button>
      </div>

      {controls.map((control) => (
        <div key={control.key} className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor={control.key} className="text-sm font-medium">
              {control.label}
            </Label>
            <span className="text-sm font-mono text-muted-foreground" data-testid={`text-${control.key}-value`}>
              {adjustments[control.key].toFixed(2)}
            </span>
          </div>
          <Slider
            id={control.key}
            min={control.min}
            max={control.max}
            step={control.step}
            value={[adjustments[control.key]]}
            onValueChange={(values) => onAdjustmentChange(control.key, values[0])}
            data-testid={`slider-${control.key}`}
          />
        </div>
      ))}
    </div>
  );
}
