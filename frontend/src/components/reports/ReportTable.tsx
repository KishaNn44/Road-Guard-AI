import { useState } from "react";
import { Download, LoaderCircle } from "lucide-react";
import api from "../../api/api";

export default function ReportTable() {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const downloadReport = async () => {
    setDownloading(true);
    setError("");
    try {
      const response = await api.get("/reports/download", { responseType: "blob" });
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = "RoadGuard_AI_Weekly_Report.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (downloadError) {
      console.error("PDF download failed:", downloadError);
      setError("The report could not be generated. Check the backend and try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-gray-700 bg-[#111827] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">Detection report</h2>
          <p className="mt-1 text-sm text-gray-400">
            Generate a PDF from saved predictions and their annotated images.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void downloadReport()}
          disabled={downloading}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-wait disabled:opacity-60"
        >
          {downloading ? <LoaderCircle className="animate-spin" size={17} /> : <Download size={17} />}
          {downloading ? "Generating…" : "Download PDF"}
        </button>
      </div>
      {error && <p role="alert" className="mt-4 text-sm text-red-400">{error}</p>}
    </section>
  );
}
