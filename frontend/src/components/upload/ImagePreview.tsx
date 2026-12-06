import { useState } from "react";
import { Clock3, FileVideo2, Image as ImageIcon, MonitorPlay } from "lucide-react";
import { useUploadContext } from "../../context/useUploadContext";

type VideoMetadata = {
  source: string;
  duration: number;
  width: number;
  height: number;
};

function formatDuration(seconds: number) {
  if (!Number.isFinite(seconds)) return "Duration unavailable";

  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export default function ImagePreview() {
  const { previewUrl, selectedFile } = useUploadContext();
  const isVideo = selectedFile ? /\.(mp4|webm|mov|avi|m4v)$/i.test(selectedFile.name) : false;
  const [videoMetadata, setVideoMetadata] = useState<VideoMetadata | null>(null);
  const [videoError, setVideoError] = useState("");
  const currentMetadata = videoMetadata?.source === previewUrl ? videoMetadata : null;

  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-white">
            {isVideo ? "Video preview" : "Image preview"}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {isVideo ? "Review the clip before running frame analysis." : "Preview the selected road image."}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300">
          {isVideo ? <FileVideo2 size={14} /> : <ImageIcon size={14} />}
          {isVideo ? "VIDEO" : "IMAGE"}
        </span>
      </div>

      <div className="road-preview-frame flex aspect-video min-h-56 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-black sm:min-h-72">
        {previewUrl ? (
          isVideo ? (
            <video
              key={previewUrl}
              src={previewUrl}
              controls
              preload="metadata"
              playsInline
              onLoadedMetadata={(event) => {
                const video = event.currentTarget;
                setVideoError("");
                setVideoMetadata({
                  source: previewUrl,
                  duration: video.duration,
                  width: video.videoWidth,
                  height: video.videoHeight,
                });
              }}
              onError={() => setVideoError("This video could not be previewed. Try another supported video file.")}
              className="h-full w-full object-contain"
              aria-label={`Video preview: ${selectedFile?.name ?? "uploaded video"}`}
            />
          ) : (
            <img
              key={previewUrl}
              src={previewUrl}
              alt="Uploaded road image preview"
              className="h-full w-full object-contain"
            />
          )
        ) : (
          <div className="road-preview-scene">
            <div className="road-preview-scan" />
            <svg viewBox="0 0 600 400" className="road-preview-svg" aria-label="Road hazard animation preview">
              <defs>
                <linearGradient id="roadGradient" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="600" height="400" fill="#0b1120" />
              <rect x="60" y="40" width="480" height="310" rx="26" fill="url(#roadGradient)" stroke="#475569" strokeWidth="3" />
              <path d="M150 120 L450 120" stroke="#facc15" strokeWidth="10" strokeDasharray="16 18" />
              <path d="M150 250 L450 250" stroke="#facc15" strokeWidth="10" strokeDasharray="16 18" />
              <path d="M205 50 L395 350" stroke="#f8fafc" strokeWidth="8" strokeOpacity="0.15" />
              <path d="M395 50 L205 350" stroke="#f8fafc" strokeWidth="8" strokeOpacity="0.15" />
              <rect x="250" y="120" width="105" height="65" rx="14" fill="#ef4444" opacity="0.9" />
              <rect x="260" y="135" width="85" height="35" rx="8" fill="#fca5a5" opacity="0.8" />
              <circle cx="220" cy="290" r="65" fill="#f97316" opacity="0.27" />
              <circle cx="380" cy="290" r="72" fill="#22c55e" opacity="0.2" />
              <path d="M138 210 L228 170 L214 248 Z" fill="#f59e0b" opacity="0.7" />
              <path d="M460 190 L350 250 L390 310 Z" fill="#ef4444" opacity="0.7" />
            </svg>
            <div className="road-preview-overlay">
              <span>Road hazard scan</span>
            </div>
          </div>
        )}
      </div>

      {selectedFile && (
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="break-all text-sm font-semibold text-white">{selectedFile.name}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </span>
            {isVideo && currentMetadata && (
              <>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300">
                  <Clock3 size={13} />
                  {formatDuration(currentMetadata.duration)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300">
                  <MonitorPlay size={13} />
                  {currentMetadata.width} × {currentMetadata.height}
                </span>
              </>
            )}
            {isVideo && !currentMetadata && !videoError && (
              <span className="rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs text-slate-400">
                Reading video details…
              </span>
            )}
          </div>
          {isVideo && videoError && (
            <p role="alert" className="mt-3 text-sm text-rose-300">{videoError}</p>
          )}
          {isVideo && currentMetadata && (
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Analysis samples up to 30 frames from this clip. It does not monitor live video.
            </p>
          )}
        </div>
      )}
    </section>
  );
}