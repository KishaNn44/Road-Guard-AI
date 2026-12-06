import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Ambulance,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  Clock3,
  MapPin,
  Radio,
  ShieldCheck,
  Siren,
  Wrench,
} from "lucide-react";
import axios from "axios";
import api from "../../api/api";

type ActionType = "police_dispatch" | "road_repair" | "traffic_diversion" | "emergency_protocol";

type ActionRecord = {
  id: number;
  action_type: ActionType;
  location: string;
  notes: string | null;
  status: string;
  external_dispatch_enabled: boolean;
  created_at: string;
};

type ModelInfo = {
  id: string;
  name: string;
  classes: string[];
  source: string;
  license: string;
  file: string;
  available: boolean;
  loaded: boolean;
};

const actionLabels: Record<ActionType, string> = {
  police_dispatch: "Request police response",
  road_repair: "Request road repair crew",
  traffic_diversion: "Request traffic diversion",
  emergency_protocol: "Submit emergency protocol alert",
};

export default function Admin() {
  const [actions, setActions] = useState<ActionRecord[]>([]);
  const [models, setModels] = useState<ModelInfo[]>([]);
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [submitting, setSubmitting] = useState<ActionType | null>(null);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const [actionsResponse, modelsResponse] = await Promise.all([
          api.get<ActionRecord[]>("/authority/actions/"),
          api.get<ModelInfo[]>("/models/"),
        ]);
        setError("");
        setActions(actionsResponse.data);
        setModels(modelsResponse.data);
      } catch (loadError) {
        console.error("Unable to load authority dashboard data:", loadError);
        setError("Could not load models or response requests. Check the backend connection.");
      } finally {
        setLoading(false);
      }
    };

    void loadAdminData();
  }, [refreshKey]);

  const pendingActions = useMemo(
    () => actions.filter((action) => action.status === "awaiting_review").length,
    [actions],
  );
  const availableModels = useMemo(
    () => models.filter((model) => model.available).length,
    [models],
  );

  const submitAction = async (actionType: ActionType) => {
    if (location.trim().length < 2) {
      setError("Enter the exact incident or road location before creating a response request.");
      return;
    }

    setError("");
    setStatusMessage("");
    setSubmitting(actionType);

    try {
      const response = await api.post<ActionRecord>("/authority/actions/", {
        action_type: actionType,
        location: location.trim(),
        notes: notes.trim() || undefined,
      });
      setActions((current) => [response.data, ...current]);
      setStatusMessage(
        `${actionLabels[actionType]} recorded for authorized review. No external unit was contacted.`,
      );
      setNotes("");
    } catch (submitError) {
      console.error("Unable to record authority request:", submitError);
      const detail = axios.isAxiosError<{ detail?: string }>(submitError)
        ? submitError.response?.data?.detail
        : undefined;
      setError(detail ?? "The request could not be saved. Please try again.");
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div className="space-y-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
            <ShieldCheck size={15} />
            Authority workspace
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Response coordination</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Review model readiness and create documented response requests for an authorized dispatcher.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-300">
          <CircleAlert size={15} />
          Manual review only
        </span>
      </header>

      {error && <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">{error}</div>}
      {statusMessage && <div role="status" className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300">{statusMessage}</div>}

      <div className="grid gap-4 sm:grid-cols-3">
        <Metric label="Saved response requests" value={actions.length} icon={<Siren size={18} className="text-blue-400" />} />
        <Metric label="Awaiting review" value={pendingActions} icon={<Clock3 size={18} className="text-amber-400" />} />
        <Metric label="Models available" value={`${availableModels}/${models.length}`} icon={<CheckCircle2 size={18} className="text-emerald-400" />} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-400"><Radio size={19} /></div>
            <div>
              <h2 className="font-semibold text-white">Create response request</h2>
              <p className="mt-1 text-xs text-slate-400">Saved to the project record; not sent to real agencies.</p>
            </div>
          </div>

          <label className="mb-4 block">
            <span className="mb-2 block text-xs font-medium text-slate-300">Incident / road location</span>
            <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950/60 px-3 focus-within:border-blue-500">
              <MapPin size={17} className="shrink-0 text-slate-500" />
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Enter a verified location or landmark"
                className="min-h-11 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                maxLength={200}
              />
            </div>
          </label>

          <label className="mb-5 block">
            <span className="mb-2 block text-xs font-medium text-slate-300">Incident details (optional)</span>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Describe the observed hazard and any verification notes"
              className="min-h-20 w-full resize-y rounded-xl border border-slate-700 bg-slate-950/60 p-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
              maxLength={1000}
            />
          </label>

          <div className="grid gap-2 sm:grid-cols-2">
            <ActionButton
              label="Police response"
              icon={<Ambulance size={17} />}
              busy={submitting === "police_dispatch"}
              disabled={!!submitting}
              onClick={() => void submitAction("police_dispatch")}
              color="red"
            />
            <ActionButton
              label="Road repair crew"
              icon={<Wrench size={17} />}
              busy={submitting === "road_repair"}
              disabled={!!submitting}
              onClick={() => void submitAction("road_repair")}
              color="amber"
            />
            <ActionButton
              label="Traffic diversion"
              icon={<ArrowUpRight size={17} />}
              busy={submitting === "traffic_diversion"}
              disabled={!!submitting}
              onClick={() => void submitAction("traffic_diversion")}
              color="blue"
            />
            <ActionButton
              label="Emergency protocol"
              icon={<Siren size={17} />}
              busy={submitting === "emergency_protocol"}
              disabled={!!submitting}
              onClick={() => void submitAction("emergency_protocol")}
              color="violet"
            />
          </div>
        </section>

        <section className="rounded-2xl border border-amber-500/20 bg-slate-900 p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-amber-500/10 p-2.5 text-amber-400"><AlertTriangle size={19} /></div>
            <div>
              <h2 className="font-semibold text-white">Integration status</h2>
              <p className="mt-1 text-xs text-slate-400">Operational dependencies not yet connected</p>
            </div>
          </div>
          <ul className="space-y-3 text-sm">
            <IntegrationRow label="Police dispatch connection" />
            <IntegrationRow label="Emergency medical service connection" />
            <IntegrationRow label="Live responder locations / nearest-unit routing" />
            <IntegrationRow label="GPS coordinates and geocoding" />
            <IntegrationRow label="Authority authentication and approval" />
          </ul>
          <p className="mt-5 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-xs leading-relaxed text-amber-200">
            No unit is contacted from this prototype. Accident predictions and response requests must be verified by an authorized person before any real dispatch.
          </p>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-6">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-semibold text-white">Model registry</h2>
            <p className="mt-1 text-xs text-slate-400">Model availability is checked from the backend weight files.</p>
          </div>
          <button type="button" onClick={() => { setLoading(true); setRefreshKey((key) => key + 1); }} className="text-xs font-medium text-blue-400 hover:text-blue-300">Refresh</button>
        </div>
        {loading && <p className="py-5 text-sm text-slate-400">Loading models and response requests…</p>}
        {!loading && models.length === 0 && !error && <p className="py-5 text-sm text-slate-400">No model status is available.</p>}
        <div className="grid gap-3 lg:grid-cols-2">
          {models.map((model) => (
            <article key={model.id} className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-white">{model.name}</h3>
                  <p className="mt-1 break-all font-mono text-[11px] text-slate-500">{model.file}</p>
                </div>
                <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${model.available ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"}`}>
                  {model.available ? (model.loaded ? "Loaded" : "Ready") : "Missing"}
                </span>
              </div>
              <p className="mt-3 text-xs text-slate-400">Classes: {model.classes.join(", ")}</p>
              <p className="mt-1 text-[11px] text-slate-500">Source: {model.source} • {model.license}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-semibold text-white">Response request log</h2>
            <p className="mt-1 text-xs text-slate-400">Persistent requests awaiting an authorized operator.</p>
          </div>
          <span className="text-xs text-slate-500">{actions.length} entries</span>
        </div>
        {actions.length === 0 && !loading && (
          <div className="p-8 text-center text-sm text-slate-400">No response requests have been created.</div>
        )}
        <div className="divide-y divide-slate-800">
          {actions.map((action) => (
            <div key={action.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-sm font-medium text-white">{actionLabels[action.action_type]}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400"><MapPin size={13} />{action.location}</p>
                {action.notes && <p className="mt-1 text-xs text-slate-500">{action.notes}</p>}
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-semibold text-amber-300">{action.status.replaceAll("_", " ")}</span>
                <span className="rounded-full border border-slate-700 px-2.5 py-1 text-[10px] text-slate-400">Not dispatched</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value, icon }: { label: string; value: number | string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-4">
      <div>
        <p className="text-xs text-slate-400">{label}</p>
        <p className="mt-2 text-2xl font-bold text-white">{value}</p>
      </div>
      <div className="rounded-lg bg-slate-800 p-2.5">{icon}</div>
    </div>
  );
}

function ActionButton({
  label,
  icon,
  busy,
  disabled,
  onClick,
  color,
}: {
  label: string;
  icon: React.ReactNode;
  busy: boolean;
  disabled: boolean;
  onClick: () => void;
  color: "red" | "amber" | "blue" | "violet";
}) {
  const colors = {
    red: "border-red-500/25 bg-red-500/10 text-red-200 hover:bg-red-500/15",
    amber: "border-amber-500/25 bg-amber-500/10 text-amber-200 hover:bg-amber-500/15",
    blue: "border-blue-500/25 bg-blue-500/10 text-blue-200 hover:bg-blue-500/15",
    violet: "border-violet-500/25 bg-violet-500/10 text-violet-200 hover:bg-violet-500/15",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 text-left text-sm font-semibold transition disabled:cursor-wait disabled:opacity-50 ${colors[color]}`}
    >
      <span className="flex items-center gap-2">{icon}{busy ? "Saving request…" : label}</span>
      {!busy && <ArrowUpRight size={15} />}
    </button>
  );
}

function IntegrationRow({ label }: { label: string }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-slate-800/70 pb-3 last:border-0 last:pb-0">
      <span className="text-slate-300">{label}</span>
      <span className="shrink-0 rounded-full bg-slate-800 px-2 py-1 text-[10px] font-medium text-slate-400">Not configured</span>
    </li>
  );
}
