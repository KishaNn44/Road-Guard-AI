import { useEffect, useMemo, useState } from "react";
import { AlertCircle, ClipboardList, LoaderCircle, SearchX } from "lucide-react";
import { useSearchParams } from "react-router-dom";

import api from "../../api/api";

import HistorySearch from "../../components/history/HistorySearch";
import HistoryFilters from "../../components/history/HistoryFilters";
import HistoryCard from "../../components/history/HistoryCard";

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

export default function History() {
  const [historyData, setHistoryData] = useState<HistoryItem[]>([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await api.get<Array<{
          id: number;
          image_name: string;
          image_url?: string;
          model_type: string;
          issue: string;
          confidence: number;
          severity: string;
          location: string;
          created_at: string;
        }>>("/history/");

        const formattedData: HistoryItem[] = response.data.map((item) => ({
          id: item.id,
          image: item.image_name,
          image_url: item.image_url,
          model_type: item.model_type,
          issue: item.issue,
          confidence: item.confidence,
          severity: item.severity,
          location: item.location,
          date: new Date(item.created_at).toLocaleString(undefined, {
            dateStyle: "medium",
            timeStyle: "short",
          }),
        }));

        setHistoryData(formattedData);
      } catch (error) {
        console.error("Failed to fetch history:", error);
        setError("Detection history could not be loaded. Check the API connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const issues = useMemo(
    () => Array.from(new Set(historyData.map((item) => item.issue))).sort(),
    [historyData],
  );
  const filteredData = useMemo(() => {
    const query = search.trim().toLowerCase();
    return historyData.filter((item) => {
      const matchSearch =
        !query ||
        item.image.toLowerCase().includes(query) ||
        item.issue.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query);
      return matchSearch && (filter === "All" || item.issue === filter);
    });
  }, [filter, historyData, search]);
  const highSeverityCount = historyData.filter((item) => item.severity === "High").length;
  const updateSearch = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value.trim()) {
      nextParams.set("q", value);
    } else {
      nextParams.delete("q");
    }
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-500">
            <ClipboardList size={15} />
            Detection records
          </div>
          <h1 className="history-page-title text-3xl font-bold tracking-tight sm:text-4xl">
            Detection history
          </h1>
          <p className="history-heading-description mt-2 text-sm">
            Review AI-identified road hazards and their reported locations.
          </p>
        </div>
        <div className="history-count-chip">
          <span className="history-count-dot" />
          {historyData.length} records
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="history-summary-card">
          <span className="history-summary-label">Total detections</span>
          <strong>{historyData.length}</strong>
          <span className="history-summary-note">All recorded inspections</span>
        </div>
        <div className="history-summary-card">
          <span className="history-summary-label">High severity</span>
          <strong className="history-summary-critical">{highSeverityCount}</strong>
          <span className="history-summary-note">Require priority review</span>
        </div>
      </div>

      <section className="history-panel">
        <div className="history-panel-heading">
          <div>
            <h2 className="text-base font-semibold">Inspection log</h2>
            <p className="history-panel-description mt-1 text-sm">Search and filter detections by issue or location.</p>
          </div>
          <span className="history-results-count">{filteredData.length} shown</span>
        </div>

        <div className="grid grid-cols-1 gap-3 border-b p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:px-5">
          <HistorySearch search={search} setSearch={updateSearch} />
          <HistoryFilters filter={filter} setFilter={setFilter} issues={issues} />
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          {loading && (
            <div className="history-empty-state">
              <LoaderCircle className="animate-spin text-blue-500" size={26} />
              <p>Loading detection history…</p>
            </div>
          )}

          {!loading && error && (
            <div className="history-empty-state">
              <AlertCircle className="text-amber-500" size={26} />
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && filteredData.map((item) => (
            <HistoryCard key={item.id} item={item} />
          ))}

          {!loading && !error && filteredData.length === 0 && (
            <div className="history-empty-state">
              <SearchX className="text-slate-400" size={28} />
              <p className="font-medium">No detections match your search</p>
              <span>Try another keyword or select “All detections”.</span>
            </div>
          )}
        </div>
        {!loading && !error && filteredData.length > 0 && (
          <div className="history-panel-footer">
            Showing {filteredData.length} of {historyData.length} detections
          </div>
        )}
      </section>
    </div>
  );
}