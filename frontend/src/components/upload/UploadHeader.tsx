import { UploadCloud } from "lucide-react";

export default function UploadHeader() {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="bg-blue-600 p-3 rounded-xl">
        <UploadCloud size={32} className="text-white" />
      </div>

      <div>
        <h1 className="text-3xl font-bold text-white">
          Analyze road images & videos
        </h1>

        <p className="text-gray-400 mt-1">
          Analyze an uploaded image/video or opt in to live camera-frame analysis.
          Findings need human verification; no CCTV connection or responder dispatch is provided.
        </p>
      </div>
    </div>
  );
}