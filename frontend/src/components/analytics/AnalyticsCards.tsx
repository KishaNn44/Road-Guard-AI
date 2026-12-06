import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";

import api from "../../api/api";


interface AnalyticsData {
  images_processed: number;
  potholes: number;
  accident_flags: number;
  average_confidence: number;
  processing_time: number;
}


export default function AnalyticsCards() {


  const [data, setData] = useState<AnalyticsData>({
    images_processed: 0,
    potholes: 0,
    accident_flags: 0,
    average_confidence: 0,
    processing_time: 0,
  });



  useEffect(() => {

    const fetchAnalytics = async () => {

      try {

        const response = await api.get("/analytics/");

        setData(response.data);

      } catch(error){

        console.error(
          "Analytics loading failed:",
          error
        );

      }

    };


    fetchAnalytics();

  }, []);



  const cards = [

    {
      title:"Images Processed",
      value:data.images_processed,
      color:"text-blue-400",
    },

    {
      title:"Potholes",
      value:data.potholes,
      color:"text-red-400",
    },

    {
      title:"Accident-scene flags",
      value:data.accident_flags,
      color:"text-red-400",
    },

    {
      title:"Average Confidence",
      value:`${data.average_confidence}%`,
      color:"text-cyan-400",
    },

    {
      title:"Processing Time",
      value:`${data.processing_time}s`,
      color:"text-purple-400",
    },

  ];



  return (

    <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      xl:grid-cols-3
      gap-6
    ">


      {cards.map((item)=>(


        <div
          key={item.title}
          className="
          relative
          overflow-hidden
          rounded-2xl
          border
          border-gray-700
          bg-gradient-to-br
          from-[#111827]
          to-[#1F2937]
          p-6
          transition-all
          duration-300
          hover:-translate-y-2
          hover:border-blue-500
          "
        >


          <div className="flex justify-between">


            <h3 className="text-gray-400 text-sm">
              {item.title}
            </h3>


            <TrendingUp
              size={20}
              className="text-blue-400"
            />


          </div>



          <p
            className={`
            text-4xl
            font-bold
            mt-5
            ${item.color}
            `}
          >
            {item.value}
          </p>


          <div className="mt-5 text-green-400 text-sm">
            ▲ Live Data
          </div>


        </div>


      ))}


    </div>

  );

}