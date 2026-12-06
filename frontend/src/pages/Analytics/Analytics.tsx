import AnalyticsCards from "../../components/analytics/AnalyticsCards";
import TrendChart from "../../components/analytics/TrendChart";
import PieStatistics from "../../components/analytics/PieStatistics";
import ComparisonChart from "../../components/analytics/ComparisonChart";
import RecentDetections from "../../components/analytics/RecentDetections";

export default function Analytics() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>

        <h1 className="text-4xl font-bold text-white">
          Analytics Dashboard
        </h1>

        <p className="text-gray-400 mt-2">
          AI detection statistics for Kathmandu Road Monitoring
        </p>

      </div>

      {/* Cards */}

      <AnalyticsCards />

      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        <TrendChart />

        <PieStatistics />

      </div>

      {/* Comparison */}

      <ComparisonChart />

      {/* Recent Table */}

      <RecentDetections />

    </div>
  );
}