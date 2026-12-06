import ReportStats from "../../components/reports/ReportStats";
import ReportTable from "../../components/reports/ReportTable";

export default function Reports() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-white">
          AI Reports
        </h1>

        <p className="text-gray-400 mt-2">
          Review saved model findings and export a detection report.
        </p>

      </div>

      {/* Statistics */}

      <ReportStats />

      {/* Report Table */}

      <ReportTable />

    </div>
  );
}