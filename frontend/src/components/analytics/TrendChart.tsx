import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import api from "../../api/api";


interface TrendData {
  day: string;
  detections: number;
}



export default function TrendChart() {

  const [trendData, setTrendData] = useState<TrendData[]>([]);



  useEffect(() => {

    const fetchTrend = async () => {

      try {

        const response = await api.get(
          "/analytics/trend"
        );


        setTrendData(
          response.data
        );


      } catch (error) {

        console.error(
          "Failed to load trend data:",
          error
        );

      }

    };


    fetchTrend();


  }, []);




  return (

    <div
      className="
      bg-[#111827]
      border
      border-gray-700
      rounded-xl
      p-6
      "
    >


      <h2
        className="
        text-white
        text-xl
        font-semibold
        mb-6
        "
      >
        Weekly Detection Trend
      </h2>




      <div className="h-[350px]">


        <ResponsiveContainer
          width="100%"
          height="100%"
        >


          <LineChart
            data={trendData}
          >


            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#374151"
            />



            <XAxis
              dataKey="day"
              stroke="#9CA3AF"
            />



            <YAxis
              stroke="#9CA3AF"
            />



            <Tooltip />



            <Line

              type="monotone"

              dataKey="detections"

              stroke="#3B82F6"

              strokeWidth={4}

              dot={{
                r: 5
              }}

            />



          </LineChart>



        </ResponsiveContainer>



      </div>



    </div>

  );

}