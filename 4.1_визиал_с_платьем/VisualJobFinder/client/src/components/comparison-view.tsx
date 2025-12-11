import { Button } from "@/components/ui/button";
import { Columns2, Maximize2 } from "lucide-react";
import { ImageCanvas } from "./image-canvas";
import type { ImageAdjustment } from "@shared/schema";

interface ComparisonViewProps {
  imageUrl: string;
  originalAdjustments: ImageAdjustment;
  currentAdjustments: ImageAdjustment;
  showComparison: boolean;
  onToggleComparison: () => void;
}

export function ComparisonView({
  imageUrl,
  originalAdjustments,
  currentAdjustments,
  showComparison,
  onToggleComparison,
}: ComparisonViewProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Preview</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={onToggleComparison}
          data-testid="button-toggle-comparison"
        >
          {showComparison ? (
            <>
              <Maximize2 className="h-4 w-4 mr-2" />
              Single View
            </>
          ) : (
            <>
              <Columns2 className="h-4 w-4 mr-2" />
              Compare
            </>
          )}
        </Button>
      </div>

      {showComparison ? (
        <div className="grid grid-cols-2 gap-6">
          <ImageCanvas
            imageUrl={imageUrl}
            adjustments={originalAdjustments}
            label="Original"
          />
          <ImageCanvas
            imageUrl={imageUrl}
            adjustments={currentAdjustments}
            label="Adjusted"
          />
        </div>
      ) : (
        <ImageCanvas
          imageUrl={imageUrl}
          adjustments={currentAdjustments}
        />
      )}
    </div>
  );
}
