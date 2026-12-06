import { createContext, useContext } from "react";

export type ModelType = "road_damage" | "accident";

interface UploadContextType {
  selectedFile: File | null;
  previewUrl: string | null;
  selectedModel: ModelType;
  setSelectedFile: (file: File | null) => void;
  setPreviewUrl: (url: string | null) => void;
  setSelectedModel: (model: ModelType) => void;
}

export const UploadContext = createContext<UploadContextType | undefined>(undefined);

export function useUploadContext() {
  const context = useContext(UploadContext);

  if (!context) {
    throw new Error("useUploadContext must be used inside UploadProvider");
  }

  return context;
}
