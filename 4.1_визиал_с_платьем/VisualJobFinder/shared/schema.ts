import { z } from "zod";

// Chat message schema
export const chatMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  content: z.string(),
  timestamp: z.number(),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;

// Image adjustment settings
export const imageAdjustmentSchema = z.object({
  blueBalance: z.number().min(0.5).max(2.0),
  goldTone: z.number().min(0.5).max(2.0),
  brightness: z.number().min(0.5).max(1.5),
  saturation: z.number().min(0.5).max(2.0),
  contrast: z.number().min(0.5).max(2.0),
});

export type ImageAdjustment = z.infer<typeof imageAdjustmentSchema>;

// Preset modes
export type PresetMode = "original" | "blue-black" | "gold-white" | "mixed";

// Chat request/response schemas
export const chatRequestSchema = z.object({
  message: z.string().min(1).max(1000),
  history: z.array(chatMessageSchema).max(50),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;

export const chatResponseSchema = z.object({
  message: z.string(),
  timestamp: z.number(),
});

export type ChatResponse = z.infer<typeof chatResponseSchema>;
