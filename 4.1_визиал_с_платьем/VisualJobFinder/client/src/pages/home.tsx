import { useState, useRef } from "react";
import { ImageUpload } from "@/components/image-upload";
import { AdjustmentControls } from "@/components/adjustment-controls";
import { PresetModes } from "@/components/preset-modes";
import { DownloadControls } from "@/components/download-controls";
import { ComparisonView } from "@/components/comparison-view";
import { ChatWidget } from "@/components/chat-widget";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { ImageAdjustment, PresetMode } from "@shared/schema";
import dressImage from "@assets/dress_1762982455128.jpg";

const defaultAdjustments: ImageAdjustment = {
  blueBalance: 1.0,
  goldTone: 1.0,
  brightness: 1.0,
  saturation: 1.0,
  contrast: 1.0,
};

export default function Home() {
  const [currentImage, setCurrentImage] = useState<string | null>(dressImage);
  const [adjustments, setAdjustments] = useState<ImageAdjustment>(defaultAdjustments);
  const [currentMode, setCurrentMode] = useState<PresetMode>("original");
  const [showComparison, setShowComparison] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const handleImageSelect = (file: File, dataUrl: string) => {
    setCurrentImage(dataUrl);
    setAdjustments(defaultAdjustments);
    setCurrentMode("original");
    toast({
      title: "Image uploaded",
      description: "Your image has been loaded successfully.",
    });
  };

  const handleClearImage = () => {
    setCurrentImage(null);
    setAdjustments(defaultAdjustments);
    setCurrentMode("original");
  };

  const handleAdjustmentChange = (key: keyof ImageAdjustment, value: number) => {
    setAdjustments((prev) => ({ ...prev, [key]: value }));
    setCurrentMode("original");
  };

  const handleReset = () => {
    setAdjustments(defaultAdjustments);
    setCurrentMode("original");
    toast({
      title: "Reset complete",
      description: "All adjustments have been reset to default values.",
    });
  };

  const handleModeChange = (mode: PresetMode, newAdjustments: ImageAdjustment) => {
    setCurrentMode(mode);
    setAdjustments(newAdjustments);
  };

  const handleDownload = async (format: "png" | "jpg", quality: number) => {
    if (!currentImage) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      for (let i = 0; i < data.length; i += 4) {
        let r = data[i] / 255;
        let g = data[i + 1] / 255;
        let b = data[i + 2] / 255;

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

        data[i] = Math.round(r * 255);
        data[i + 1] = Math.round(g * 255);
        data[i + 2] = Math.round(b * 255);
      }

      ctx.putImageData(imageData, 0, 0);

      const mimeType = format === "png" ? "image/png" : "image/jpeg";
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `color-perception-${Date.now()}.${format}`;
            a.click();
            URL.revokeObjectURL(url);
            
            toast({
              title: "Download complete",
              description: `Your image has been saved as ${format.toUpperCase()}.`,
            });
          }
        },
        mimeType,
        quality
      );
    };

    img.src = currentImage;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Color Perception Analyzer</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {!currentImage ? (
          <div className="max-w-2xl mx-auto py-12">
            <ImageUpload
              onImageSelect={handleImageSelect}
              currentImage={currentImage}
              onClearImage={handleClearImage}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
            <aside className="space-y-6">
              <Card className="p-6">
                <ImageUpload
                  onImageSelect={handleImageSelect}
                  currentImage={currentImage}
                  onClearImage={handleClearImage}
                />
                
                <div className="mt-6 space-y-6">
                  <PresetModes
                    currentMode={currentMode}
                    onModeChange={handleModeChange}
                  />
                  
                  <AdjustmentControls
                    adjustments={adjustments}
                    onAdjustmentChange={handleAdjustmentChange}
                    onReset={handleReset}
                  />
                  
                  <DownloadControls onDownload={handleDownload} />
                </div>
              </Card>
            </aside>

            <section className="space-y-6">
              <ComparisonView
                imageUrl={currentImage}
                originalAdjustments={defaultAdjustments}
                currentAdjustments={adjustments}
                showComparison={showComparison}
                onToggleComparison={() => setShowComparison(!showComparison)}
              />
            </section>
          </div>
        )}
      </main>

      <ChatWidget />
    </div>
  );
}
