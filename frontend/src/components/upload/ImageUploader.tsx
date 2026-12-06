import { useRef } from "react";
import { useEffect } from "react";
import { UploadCloud } from "lucide-react";
import { useUploadContext } from "../../context/useUploadContext";
import { useState } from "react";

const supportedTypes = ["image/jpeg", "image/png", "image/webp", "image/bmp"];
const supportedVideoExtensions = [".mp4", ".webm", ".mov", ".avi", ".m4v"];
const maxImageSize = 20 * 1024 * 1024;
const maxVideoSize = 100 * 1024 * 1024;

export default function ImageUploader() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [validationMessage, setValidationMessage] = useState("");

  const {
    setSelectedFile,
    setPreviewUrl,
    previewUrl,
  } = useUploadContext();

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFile = (file: File) => {
    const extension = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`;
    const isVideo = supportedVideoExtensions.includes(extension);
    if (!isVideo && !supportedTypes.includes(file.type)) {
      setValidationMessage("Choose a JPEG, PNG, WEBP, BMP image or MP4, WEBM, MOV, AVI, or M4V video.");
      return;
    }
    if (file.size > (isVideo ? maxVideoSize : maxImageSize)) {
      setValidationMessage(isVideo ? "Videos must be 100 MB or smaller." : "Images must be 20 MB or smaller.");
      return;
    }

    setValidationMessage("");
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>
  ) => {
    e.preventDefault();

    if (e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="
        border-2
        border-dashed
        border-blue-500
        rounded-2xl
        p-16
        text-center
        bg-slate-900
      "
    >
      <UploadCloud
        size={60}
        className="mx-auto text-blue-500 mb-4"
      />

      <h2 className="text-2xl font-semibold text-white">
        Drag & Drop Road Images or Videos
      </h2>

      <p className="text-gray-400 mt-2">
        or click below to browse files
      </p>

      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.bmp,.mp4,.webm,.mov,.avi,.m4v,image/jpeg,image/png,image/webp,image/bmp,video/mp4,video/webm,video/quicktime,video/x-msvideo,video/x-m4v"
        hidden
        onChange={handleChange}
      />

      <button
        onClick={() => inputRef.current?.click()}
        className="
          mt-6
          bg-blue-600
          hover:bg-blue-700
          px-8
          py-3
          rounded-lg
          text-white
          font-semibold
          transition
        "
      >
        Browse Files
      </button>

      <div className="mt-8 text-sm text-gray-500">
        Images: JPG • PNG • WEBP • BMP (20 MB max) · Videos: MP4 • WEBM • MOV • AVI • M4V (100 MB max, 60 seconds max)
      </div>

      {validationMessage && (
        <p role="alert" className="mt-3 text-sm text-red-400">{validationMessage}</p>
      )}
    </div>
  );
}