import { useState } from "react";
import { AlertCircle, CheckCircle, Loader2, Play } from "lucide-react";
import axios from "axios";

import api from "../../api/api";
import { useUploadContext, type ModelType } from "../../context/useUploadContext";

type PredictionResult = {
  id: number;
  image_name: string;
  image_url: string;
  issue: string;
  confidence: number;
  severity: string;
  location: string;
  processing_time: number;
  model_type: ModelType;
};

type VideoSummary = {
  duration_seconds: number;
  frames_analyzed: number;
  frames_with_detections: number;
};

export default function DetectionPanel() {
  const { selectedFile, selectedModel, setSelectedModel } = useUploadContext();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [videoSummary, setVideoSummary] = useState<VideoSummary | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const isVideo = selectedFile ? /\.(mp4|webm|mov|avi|m4v)$/i.test(selectedFile.name) : false;

  const runDetection = async () => {
    if (!selectedFile) {
      setErrorMessage("Select an image or video before running detection.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setResult(null);
    setVideoSummary(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      const response = await api.post<{
        prediction: PredictionResult;
        video_summary?: VideoSummary;
      }>(
        isVideo
          ? `/predict/video?model_type=${selectedModel}`
          : `/predict/?model_type=${selectedModel}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      setResult(response.data.prediction);
      setVideoSummary(response.data.video_summary ?? null);
    } catch (error) {
      console.error("Prediction failed:", error);
      const detail = axios.isAxiosError<{ detail?: string }>(error)
        ? error.response?.data?.detail
        : undefined;
      setErrorMessage(detail ?? "Prediction failed. Check that the backend and selected model are available.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-900 p-6 sm:p-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Analyze {isVideo ? "video" : "image"}</h2>
        <p className="mt-2 text-sm text-slate-400">
          Choose a model. Videos are sampled at up to 30 frames; results are decision support and require human review.
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setSelectedModel("road_damage")}
          aria-pressed={selectedModel === "road_damage"}
          className={`rounded-xl border p-4 text-left transition ${
            selectedModel === "road_damage"
              ? "border-blue-500 bg-blue-500/10"
              : "border-slate-700 bg-slate-950/50 hover:border-slate-500"
          }`}
        >
          <span className="block font-semibold text-white">Road damage</span>
          <span className="mt-1 block text-xs text-slate-400">Pothole segmentation on images or sampled video frames</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedModel("accident")}
          aria-pressed={selectedModel === "accident"}
          className={`rounded-xl border p-4 text-left transition ${
            selectedModel === "accident"
              ? "border-red-500 bg-red-500/10"
              : "border-slate-700 bg-slate-950/50 hover:border-slate-500"
          }`}
        >
          <span className="block font-semibold text-white">Accident detection</span>
          <span className="mt-1 block text-xs text-slate-400">Collision classes in images or sampled video frames</span>
        </button>
      </div>

      {selectedModel === "accident" && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          Uploaded media is analyzed separately from the live camera panel above. All findings need human verification; this app does not dispatch emergency services.
        </div>
      )}

      <button
        onClick={runDetection}
        disabled={!selectedFile || loading}
        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
      >
        {loading ? <Loader2 size={18} className="animate-spin" /> : <Play size={18} />}
        {loading ? (isVideo ? "Analyzing video…" : "Analyzing image…") : "Run detection"}
      </button>

      {errorMessage && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          {errorMessage}
        </div>
      )}

      {result && (
        <div className="mt-6 grid gap-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:p-5">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <CheckCircle className="text-emerald-400" size={19} />
              <h3 className="font-semibold text-white">Analysis complete</h3>
            </div>
            <dl className="grid grid-cols-[130px_1fr] gap-y-2 text-sm">
              <dt className="text-slate-400">Model</dt>
              <dd className="text-white">{result.model_type === "accident" ? "Accident detection" : "Road damage"}</dd>
              <dt className="text-slate-400">Finding</dt>
              <dd className="font-semibold text-white">{result.issue}</dd>
              <dt className="text-slate-400">Confidence</dt>
              <dd className="text-emerald-300">{result.confidence}%</dd>
              <dt className="text-slate-400">Severity</dt>
              <dd className="text-white">{result.severity}</dd>
              <dt className="text-slate-400">Location</dt>
              <dd className="text-white">Not provided</dd>
              <dt className="text-slate-400">Processing time</dt>
              <dd className="text-white">{result.processing_time}s</dd>
              {videoSummary && (
                <>
                  <dt className="text-slate-400">Video duration</dt>
                  <dd className="text-white">{videoSummary.duration_seconds}s</dd>
                  <dt className="text-slate-400">Frames analyzed</dt>
                  <dd className="text-white">{videoSummary.frames_analyzed}</dd>
                  <dt className="text-slate-400">Frames with findings</dt>
                  <dd className="text-white">{videoSummary.frames_with_detections}</dd>
                </>
              )}
            </dl>
          </div>
          <img
            src={`${api.defaults.baseURL}${result.image_url}`}
            alt={`Model annotated image: ${result.issue}`}
            className="max-h-48 w-full rounded-lg border border-slate-700 object-contain"
          />
        </div>
      )}
    </section>
  );
}
