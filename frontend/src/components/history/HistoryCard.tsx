import { AlertTriangle, Clock3, MapPin } from "lucide-react";
import api from "../../api/api";

interface HistoryItem {
  id: number;
  image: string;
  image_url?: string;
  model_type: string;
  issue: string;
  confidence: number;
  severity: string;
  location: string;
  date: string;
}

interface Props {
  item: HistoryItem;
}

export default function HistoryCard({ item }: Props) {
  const severityClass = item.severity === "High"
    ? "severity-high"
    : item.severity === "Medium"
      ? "severity-medium"
      : "severity-low";

  return (
    <article className="history-card">
      <div className="history-thumbnail">
        {item.image_url ? (
          <img
            src={`${api.defaults.baseURL}${item.image_url}`}
            alt={`Detection: ${item.issue}`}
            loading="lazy"
          />
        ) : (
          <div className="history-thumbnail-placeholder">
            <AlertTriangle size={22} />
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="history-card-title truncate">{item.issue}</h2>
            <p className="history-card-subtitle mt-1 truncate">{item.image}</p>
          </div>
          <span className={`severity-badge ${severityClass}`}>{item.severity} severity</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-4">
          <div className="history-meta">
            <MapPin size={15} />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="history-meta">
            <span className="truncate">{item.model_type === "accident" ? "Accident model" : "Road damage model"}</span>
          </div>
          <div className="history-meta">
            <Clock3 size={15} />
            <span>{item.date}</span>
          </div>
          <div className="history-confidence">
            <span>Confidence</span>
            <strong>{item.confidence}%</strong>
            <div className="confidence-track">
              <span style={{ width: `${Math.min(100, Math.max(0, item.confidence))}%` }} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}