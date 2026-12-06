import { useState } from "react";
import type { ReactNode } from "react";
import { UploadContext, type ModelType } from "./useUploadContext";

export function UploadProvider({ children }: { children: ReactNode }) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<ModelType>("road_damage");

  return (
    <UploadContext.Provider
      value={{
        selectedFile,
        previewUrl,
        selectedModel,
        setSelectedFile,
        setPreviewUrl,
        setSelectedModel,
      }}
    >
      {children}
    </UploadContext.Provider>
  );
}