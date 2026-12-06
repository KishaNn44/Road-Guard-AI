import { useEffect, useState } from "react";
import { Activity, CalendarDays, ClipboardCheck, Clock3, LoaderCircle } from "lucide-react";
import api from "../../api/api";

type ReportStatistics = {
  total_detections: number;
  detections_this_week: number;
  detections_this_month: number;
  last_detection: string | null;
};

export default function ReportStats() {
  const [stats, setStats] = useState<ReportStatistics | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get<ReportStatistics>("/reports/")
      .then((response) => setStats(response.data))
      .catch((loadError: unknown) => {
        console.error("Unable to load report statistics:", loadError);
        setError("Report statistics could not be loaded.");
      });
  }, []);

  const cards = [
    { title: "Saved detections", value: stats?.total_detections, icon: ClipboardCheck, color: "text-blue-400" },
    { title: "This week", value: stats?.detections_this_week, icon: Activity, color: "text-emerald-400" },
    { title: "This month", value: stats?.detections_this_month, icon: CalendarDays, color: "text-amber-400" },
    {
      title: "Last detection",
      value: stats?.last_detection ? new Date(stats.last_detection).toLocaleDateString() : "—",
      icon: Clock3,
      color: "text-cyan-400",
    },
  ];

  return (
    <section aria-label="Detection report statistics">
      {error && <p role="alert" className="mb-3 text-sm text-amber-400">{error}</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-2xl border border-gray-700 bg-[#111827] p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-medium text-gray-400">{card.title}</h3>
                <Icon className={card.color} size={18} />
              </div>
              <p className={`mt-4 text-2xl font-bold ${card.color}`}>
                {card.value === undefined ? <LoaderCircle className="animate-spin" size={23} /> : card.value}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
