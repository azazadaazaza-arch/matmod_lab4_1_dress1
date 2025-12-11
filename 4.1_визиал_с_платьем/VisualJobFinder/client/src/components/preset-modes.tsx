import { Palette, Eye, Sparkles, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PresetMode, ImageAdjustment } from "@shared/schema";

interface PresetModesProps {
  currentMode: PresetMode;
  onModeChange: (mode: PresetMode, adjustments: ImageAdjustment) => void;
}

const presets = [
  {
    mode: "original" as const,
    label: "Original",
    icon: ImageIcon,
    adjustments: {
      blueBalance: 1.0,
      goldTone: 1.0,
      brightness: 1.0,
      saturation: 1.0,
      contrast: 1.0,
    },
  },
  {
    mode: "blue-black" as const,
    label: "Blue/Black",
    icon: Eye,
    adjustments: {
      blueBalance: 1.5,
      goldTone: 0.6,
      brightness: 0.85,
      saturation: 1.2,
      contrast: 1.1,
    },
  },
  {
    mode: "gold-white" as const,
    label: "Gold/White",
    icon: Sparkles,
    adjustments: {
      blueBalance: 0.6,
      goldTone: 1.4,
      brightness: 1.15,
      saturation: 1.1,
      contrast: 0.95,
    },
  },
  {
    mode: "mixed" as const,
    label: "Mixed Perception",
    icon: Palette,
    adjustments: {
      blueBalance: 1.0,
      goldTone: 1.0,
      brightness: 1.0,
      saturation: 1.3,
      contrast: 1.05,
    },
  },
];

export function PresetModes({ currentMode, onModeChange }: PresetModesProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Preset Modes</h2>
      <div className="grid grid-cols-2 gap-3">
        {presets.map((preset) => {
          const Icon = preset.icon;
          const isActive = currentMode === preset.mode;
          
          return (
            <Button
              key={preset.mode}
              variant={isActive ? "default" : "outline"}
              className="h-auto flex-col gap-2 p-4"
              onClick={() => onModeChange(preset.mode, preset.adjustments)}
              data-testid={`button-preset-${preset.mode}`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{preset.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
