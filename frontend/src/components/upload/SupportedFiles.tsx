import { AlertTriangle, Image, ScanSearch } from "lucide-react";

const analysisOptions = [
  {
    title: "Images & video",
    detail: "Images up to 20 MB · MP4, WEBM, MOV, AVI, M4V up to 100 MB / 60 sec",
    icon: Image,
    color: "text-blue-400",
  },
  {
    title: "Pothole segmentation",
    detail: "Pothole segmentation on images or sampled video frames",
    icon: ScanSearch,
    color: "text-emerald-400",
  },
  {
    title: "Accident-scene review",
    detail: "Collision classes on images or sampled video frames",
    icon: AlertTriangle,
    color: "text-amber-400",
  },
];

export default function SupportedFiles() {
  return (
    <section aria-label="Analysis capabilities" className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {analysisOptions.map((option) => {
        const Icon = option.icon;
        return (
          <div key={option.title} className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800">
              <Icon className={option.color} size={21} />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-white">{option.title}</h3>
            <p className="mt-1 text-xs text-slate-400">{option.detail}</p>
          </div>
        );
      })}
    </section>
  );
}
