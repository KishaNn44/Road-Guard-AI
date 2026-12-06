import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Camera, CameraOff, LoaderCircle, ShieldAlert } from "lucide-react";
import axios from "axios";

import api from "../../api/api";

type LiveDetection = {
  label: string;
  confidence: number;
  box: [number, number, number, number];
};

type LiveFrameResult = {
  width: number;
  height: number;
  detections: LiveDetection[];
};

const FRAME_INTERVAL_MS = 1500;

function createFrameBlob(video: HTMLVideoElement): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const context = canvas.getContext("2d");
  if (!context) {
    return Promise.reject(new Error("Could not prepare a camera frame."));
  }

  context.drawImage(video, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("Could not encode the camera frame."));
      }
    }, "image/jpeg", 0.78);
  });
}

export default function LiveAccidentMonitor() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [startingCamera, setStartingCamera] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [detections, setDetections] = useState<LiveDetection[]>([]);
  const [error, setError] = useState("");
  const [lastAnalyzedAt, setLastAnalyzedAt] = useState<string | null>(null);
  const [cameraSize, setCameraSize] = useState<{ width: number; height: number } | null>(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setAnalyzing(false);
    setDetections([]);
    setLastAnalyzedAt(null);
    setCameraSize(null);
  };

  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  useEffect(() => {
    if (!cameraActive) return;

    let cancelled = false;
    let timer: number | undefined;
    let controller: AbortController | undefined;

    const analyzeNextFrame = async () => {
      const video = videoRef.current;
      if (!video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || video.videoWidth === 0) {
        timer = window.setTimeout(analyzeNextFrame, 300);
        return;
      }

      controller = new AbortController();
      setAnalyzing(true);
      try {
        const frame = await createFrameBlob(video);
        const formData = new FormData();
        formData.append("file", frame, "live-camera-frame.jpg");
        const response = await api.post<LiveFrameResult>("/predict/live-frame", formData, {
          headers: { "Content-Type": "multipart/form-data" },
          signal: controller.signal,
          timeout: 15000,
        });
        if (cancelled) return;
        setDetections(response.data.detections);
        setLastAnalyzedAt(new Date().toLocaleTimeString());
        setError("");
      } catch (frameError) {
        if (!cancelled && !axios.isCancel(frameError)) {
          console.error("Live camera frame analysis failed:", frameError);
          const detail = axios.isAxiosError<{ detail?: string }>(frameError)
            ? frameError.response?.data?.detail
            : undefined;
          setError(detail ?? "Live analysis is unavailable. Check the API and accident model.");
        }
      } finally {
        if (!cancelled) {
          setAnalyzing(false);
          timer = window.setTimeout(analyzeNextFrame, FRAME_INTERVAL_MS);
        }
      }
    };

    void analyzeNextFrame();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      controller?.abort();
    };
  }, [cameraActive]);

  const startCamera = async () => {
    setError("");
    setDetections([]);
    setStartingCamera(true);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera access requires HTTPS or localhost and a supported browser.");
      setStartingCamera(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      if (videoRef.current.videoWidth && videoRef.current.videoHeight) {
        setCameraSize({
          width: videoRef.current.videoWidth,
          height: videoRef.current.videoHeight,
        });
      }
      }
      setCameraActive(true);
    } catch (cameraError) {
      console.error("Unable to start live camera:", cameraError);
      if (cameraError instanceof DOMException && cameraError.name === "NotAllowedError") {
        setError("Camera permission was denied. Allow camera access in your browser settings and try again.");
      } else if (cameraError instanceof DOMException && cameraError.name === "NotFoundError") {
        setError("No camera was found. Connect a camera and try again.");
      } else {
        setError("The camera could not start. Check that it is connected and not being used by another app.");
      }
      stopCamera();
    } finally {
      setStartingCamera(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-900 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <Camera className="text-blue-400" size={20} />
            <h2 className="text-xl font-semibold text-white">Live accident detection</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Analyze frames from this device’s camera with the accident model. Allow camera access to start.
          </p>
        </div>
        {cameraActive && (
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            CAMERA ON
          </span>
        )}
      </div>

      <div
        className="relative mt-5 w-full overflow-hidden rounded-xl border border-slate-700 bg-black"
        style={{ aspectRatio: cameraSize ? `${cameraSize.width} / ${cameraSize.height}` : "16 / 9" }}
      >
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          onLoadedMetadata={(event) => {
            setCameraSize({
              width: event.currentTarget.videoWidth,
              height: event.currentTarget.videoHeight,
            });
          }}
          className={`h-full w-full object-contain ${cameraActive ? "" : "hidden"}`}
          aria-label="Live camera preview"
        />
        {!cameraActive && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <CameraOff className="text-slate-500" size={34} />
            <p className="text-sm text-slate-400">Camera is off. Start the camera to see the live preview.</p>
          </div>
        )}
        {cameraActive && detections.map((detection, index) => {
          const [x1, y1, x2, y2] = detection.box;
          return (
            <div
              key={`${detection.label}-${index}`}
              className="pointer-events-none absolute border-2 border-rose-400"
              style={{
                left: `${x1 * 100}%`,
                top: `${y1 * 100}%`,
                width: `${(x2 - x1) * 100}%`,
                height: `${(y2 - y1) * 100}%`,
              }}
            >
              <span className="absolute -top-6 left-0 whitespace-nowrap rounded bg-rose-600 px-2 py-1 text-[11px] font-semibold text-white">
                {detection.label} · {detection.confidence}%
              </span>
            </div>
          );
        })}
        {cameraActive && detections.length > 0 && (
          <div role="status" className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-lg bg-rose-950/90 px-3 py-2 text-xs font-semibold text-rose-100">
            <AlertTriangle size={15} />
            Potential accident pattern — verify immediately
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!cameraActive ? (
          <button
            type="button"
            onClick={() => void startCamera()}
            disabled={startingCamera}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            {startingCamera ? <LoaderCircle size={17} className="animate-spin" /> : <Camera size={17} />}
            {startingCamera ? "Requesting camera…" : "Start live camera"}
          </button>
        ) : (
          <button
            type="button"
            onClick={stopCamera}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20"
          >
            <CameraOff size={17} />
            Stop camera
          </button>
        )}
        {cameraActive && (
          <span className="inline-flex items-center gap-2 text-xs text-slate-400">
            {analyzing && <LoaderCircle size={14} className="animate-spin" />}
            {analyzing ? "Analyzing camera frame…" : lastAnalyzedAt ? `Updated ${lastAnalyzedAt}` : "Starting analysis…"}
          </span>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">
          {error}
        </p>
      )}

      <div className="mt-4 flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/5 p-3 text-xs leading-relaxed text-amber-200">
        <ShieldAlert size={16} className="mt-0.5 shrink-0" />
        <span>
          Frames are sent to the configured RoadGuard API about every 1.5 seconds for inference and are not saved to detection history. This is advisory camera-frame detection—not a guaranteed emergency alert, CCTV connection, or dispatch service.
        </span>
      </div>
    </section>
  );
}
