import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import api from "../../api/api";


interface DetectionData {
  type: string;
  total: number;
}


export default function ComparisonChart() {


  const [comparisonData, setComparisonData] = useState<DetectionData[]>([]);



  useEffect(() => {


    const fetchComparison = async () => {


      try {


        const response = await api.get("/analytics/");


        const data = response.data;



        setComparisonData([


          {
            type: "Potholes",
            total: data.potholes,
          },


          {
            type: "Accident scenes",
            total: data.accident_flags,
          },


        ]);



      } catch(error){


        console.error(
          "Failed to load comparison data:",
          error
        );


      }


    };



    fetchComparison();


  }, []);





  return (

    <div className="bg-[#111827] border border-gray-700 rounded-2xl p-6">


      <h2 className="text-white text-xl font-semibold mb-6">

        Detection Comparison

      </h2>



      <div className="h-[350px]">


        <ResponsiveContainer
          width="100%"
          height="100%"
        >


          <BarChart data={comparisonData}>


            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#374151"
            />



            <XAxis
              dataKey="type"
              stroke="#9CA3AF"
            />



            <YAxis
              stroke="#9CA3AF"
            />



            <Tooltip />



            <Bar
              dataKey="total"
              fill="#3B82F6"
              radius={[8,8,0,0]}
            />



          </BarChart>



        </ResponsiveContainer>



      </div>



    </div>


  );

}