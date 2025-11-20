export interface GeneratedImage {
  id: string;
  base64: string;
  prompt: string;
  timestamp: number;
}

export type AspectRatio = '9:16'; // Enforced by requirements

export interface GenerationState {
  isGenerating: boolean;
  isRemixing: boolean;
  error: string | null;
}
