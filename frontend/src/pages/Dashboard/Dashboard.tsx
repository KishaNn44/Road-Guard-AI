import { useEffect, useState } from "react";

import StatCard from "../../components/dashboard/StatCard";

import {
  PhotoIcon,
  ExclamationTriangleIcon,
  WrenchScrewdriverIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";

import TrendChart from "../../components/analytics/TrendChart";
import PieStatistics from "../../components/analytics/PieStatistics";
import RecentDetections from "../../components/analytics/RecentDetections";

import ModelStatus from "../../components/dashboard/ModelStatus";
import QuickActions from "../../components/dashboard/QuickActions";

import api from "../../api/api";


type AnalyticsData = {
  images_processed: number;
  potholes: number;
  accident_flags: number;
  average_confidence: number;
};


export default function Dashboard() {

  const [analytics, setAnalytics] = useState<AnalyticsData>({
    images_processed: 0,
    potholes: 0,
    accident_flags: 0,
    average_confidence: 0,
  });


  useEffect(() => {

    const fetchAnalytics = async () => {

      try {

        const response = await api.get("/analytics/");

        setAnalytics(response.data);

      } catch (error) {

        console.error(
          "Failed to fetch analytics:",
          error
        );

      }

    };


    fetchAnalytics();

  }, []);



  return (
    <div className="space-y-8">

      {/* Header */}
      <div>

        <h1 className="text-4xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-slate-400 mt-2">
          AI Powered Kathmandu Road Condition Monitoring System
        </p>

      </div>



      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">


        <StatCard
          title="Images Processed"
          value={analytics.images_processed.toString()}
          color="text-blue-400"
          icon={
            <PhotoIcon className="h-8 w-8" />
          }
        />


        <StatCard
          title="Potholes"
          value={analytics.potholes.toString()}
          color="text-red-400"
          icon={
            <ExclamationTriangleIcon className="h-8 w-8" />
          }
        />


        <StatCard
          title="Accident-scene flags"
          value={analytics.accident_flags.toString()}
          color="text-yellow-400"
          icon={
            <WrenchScrewdriverIcon className="h-8 w-8" />
          }
        />


        <StatCard
          title="Average Confidence"
          value={`${analytics.average_confidence}%`}
          color="text-green-400"
          icon={
            <CheckBadgeIcon className="h-8 w-8" />
          }
        />


      </div>



      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        <TrendChart />

        <PieStatistics />

      </div>



      {/* Recent Detections */}
      <RecentDetections />



      {/* Bottom Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        <ModelStatus />

        <QuickActions />

      </div>


    </div>
  );
}