import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { ImageAdjustment } from "@shared/schema";

interface ImageCanvasProps {
  imageUrl: string;
  adjustments: ImageAdjustment;
  label?: string;
}

export function ImageCanvas({ imageUrl, adjustments, label }: ImageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const originalImageDataRef = useRef<ImageData | null>(null);
  const outputImageDataRef = useRef<ImageData | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    
    img.onload = () => {
      const maxWidth = 800;
      const maxHeight = 600;
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }
      if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }

      canvas.width = width;
      canvas.height = height;
      setDimensions({ width, height });

      ctx.drawImage(img, 0, 0, width, height);
      originalImageDataRef.current = ctx.getImageData(0, 0, width, height);
      outputImageDataRef.current = null;
      setIsLoading(false);
    };

    img.src = imageUrl;

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [imageUrl]);

  useEffect(() => {
    if (!originalImageDataRef.current || isLoading) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const sourceData = originalImageDataRef.current!;
      
      if (!outputImageDataRef.current) {
        outputImageDataRef.current = ctx.createImageData(sourceData);
      }
      
      const outputData = outputImageDataRef.current;
      const src = sourceData.data;
      const dst = outputData.data;

      for (let i = 0; i < src.length; i += 4) {
        let r = src[i] / 255;
        let g = src[i + 1] / 255;
        let b = src[i + 2] / 255;

        r *= adjustments.goldTone;
        b *= adjustments.blueBalance;
        r = Math.max(0, Math.min(1, r));
        b = Math.max(0, Math.min(1, b));
        
        r *= adjustments.brightness;
        g *= adjustments.brightness;
        b *= adjustments.brightness;
        r = Math.max(0, Math.min(1, r));
        g = Math.max(0, Math.min(1, g));
        b = Math.max(0, Math.min(1, b));

        const gray = 0.2989 * r + 0.587 * g + 0.114 * b;
        r = gray + adjustments.saturation * (r - gray);
        g = gray + adjustments.saturation * (g - gray);
        b = gray + adjustments.saturation * (b - gray);
        r = Math.max(0, Math.min(1, r));
        g = Math.max(0, Math.min(1, g));
        b = Math.max(0, Math.min(1, b));

        const contrastFactor = adjustments.contrast;
        r = (r - 0.5) * contrastFactor + 0.5;
        g = (g - 0.5) * contrastFactor + 0.5;
        b = (b - 0.5) * contrastFactor + 0.5;
        r = Math.max(0, Math.min(1, r));
        g = Math.max(0, Math.min(1, g));
        b = Math.max(0, Math.min(1, b));

        dst[i] = Math.round(r * 255);
        dst[i + 1] = Math.round(g * 255);
        dst[i + 2] = Math.round(b * 255);
        dst[i + 3] = src[i + 3];
      }

      ctx.putImageData(outputData, 0, 0);
    });
  }, [adjustments, isLoading]);

  return (
    <div className="space-y-3">
      {label && (
        <h3 className="text-sm font-medium text-foreground">{label}</h3>
      )}
      <Card className="p-6 flex items-center justify-center bg-muted/30">
        {isLoading && (
          <Skeleton className="w-full h-96" data-testid="skeleton-canvas" />
        )}
        <canvas
          ref={canvasRef}
          className={isLoading ? "hidden" : "max-w-full h-auto"}
          data-testid="canvas-image"
        />
      </Card>
    </div>
  );
}
