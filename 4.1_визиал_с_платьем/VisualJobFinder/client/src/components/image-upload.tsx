import { useCallback, useState, useRef } from "react";
import { Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onImageSelect: (file: File, dataUrl: string) => void;
  currentImage: string | null;
  onClearImage: () => void;
}

export function ImageUpload({ onImageSelect, currentImage, onClearImage }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const dragCounterRef = useRef(0);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        onImageSelect(file, dataUrl);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      dragCounterRef.current = 0;

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current++;
    setIsDragging(true);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounterRef.current--;
    if (dragCounterRef.current === 0) {
      setIsDragging(false);
    }
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  if (currentImage) {
    return (
      <div className="space-y-3">
        <div
          className="relative"
          onDrop={handleDrop}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <img
            src={currentImage}
            alt="Uploaded preview"
            className={cn(
              "w-full h-auto rounded-md transition-opacity",
              isDragging && "opacity-50"
            )}
            data-testid="img-preview"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 z-10"
            onClick={onClearImage}
            data-testid="button-clear-image"
          >
            <X className="h-4 w-4" />
          </Button>
          {isDragging && (
            <div className="absolute inset-0 flex items-center justify-center bg-primary/10 border-2 border-primary border-dashed rounded-md pointer-events-none">
              <p className="text-sm font-medium text-primary">Drop to replace</p>
            </div>
          )}
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="hidden"
          id="file-replace"
          data-testid="input-file-replace"
        />
        <label htmlFor="file-replace" className="w-full">
          <Button variant="outline" className="w-full" asChild data-testid="button-replace-image">
            <span>Replace Image</span>
          </Button>
        </label>
      </div>
    );
  }

  return (
    <Card
      className={cn(
        "border-2 border-dashed transition-colors p-12",
        isDragging && "border-primary bg-accent"
      )}
      onDrop={handleDrop}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      data-testid="dropzone-upload"
    >
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="rounded-full bg-primary/10 p-6">
          <Upload className="h-12 w-12 text-primary" />
        </div>
        
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold">Upload an Image</h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            Drag and drop your image here, or click the button below to browse your files
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
            id="file-upload"
            data-testid="input-file"
          />
          <label htmlFor="file-upload">
            <Button asChild data-testid="button-browse-files">
              <span>Browse Files</span>
            </Button>
          </label>
          <p className="text-xs text-muted-foreground">
            Supports: JPG, PNG, GIF, WebP
          </p>
        </div>
      </div>
    </Card>
  );
}
