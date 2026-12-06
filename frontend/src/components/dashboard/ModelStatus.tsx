import { useEffect, useState } from "react";
import { Brain, CheckCircle2, CircleAlert, LoaderCircle } from "lucide-react";
import api from "../../api/api";

type ModelInfo = {
  id: string;
  name: string;
  classes: string[];
  file: string;
  available: boolean;
  loaded: boolean;
};

export default function ModelStatus() {
  const [models, setModels] = useState<ModelInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get<ModelInfo[]>("/models/")
      .then((response) => setModels(response.data))
      .catch((loadError: unknown) => {
        console.error("Failed to load model status:", loadError);
        setError("Model status unavailable. Check the backend connection.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="rounded-2xl border border-gray-700 bg-[#111827] p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">AI model registry</h2>
          <p className="mt-1 text-xs text-gray-400">Live status from the inference API</p>
        </div>
        <Brain className="text-cyan-400" size={21} />
      </div>

      {loading && (
        <div className="flex items-center gap-2 py-5 text-sm text-gray-400">
          <LoaderCircle className="animate-spin" size={17} />
          Checking installed models…
        </div>
      )}
      {error && <p role="alert" className="py-4 text-sm text-amber-300">{error}</p>}
      {!loading && !error && models.length === 0 && (
        <p className="py-4 text-sm text-gray-400">No model registry entries are available.</p>
      )}

      <div className="space-y-3">
        {models.map((model) => (
          <div key={model.id} className="flex items-center justify-between gap-4 rounded-xl border border-gray-700 bg-[#1F2937] p-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">{model.name}</p>
              <p className="mt-1 truncate text-xs text-gray-400">{model.classes.join(", ")}</p>
            </div>
            <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${model.available ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"}`}>
              {model.available ? <CheckCircle2 size={13} /> : <CircleAlert size={13} />}
              {model.available ? (model.loaded ? "Loaded" : "Ready") : "Missing"}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-gray-400">
        These community weights require local validation before operational decisions.
      </p>
    </section>
  );
}
