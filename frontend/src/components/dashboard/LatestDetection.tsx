import { useEffect, useState } from "react";

import api from "../../api/api";


interface Detection {

  image_name: string;
  image_url?: string;
  issue: string;
  confidence: number;
  severity: string;
  location: string;

}


export default function LatestDetection() {


  const [detection, setDetection] = useState<Detection | null>(null);



  useEffect(() => {


    const fetchLatest = async () => {


      try {


        const response = await api.get("/history/");


        if(response.data.length > 0){

          setDetection(response.data[0]);

        }


      } catch(error){

        console.error(
          "Failed to load latest detection",
          error
        );

      }


    };


    fetchLatest();


  }, []);




  if(!detection){

    return null;

  }




  return (

    <div
      className="
      bg-[#111827]
      border
      border-gray-700
      rounded-2xl
      p-6
      "
    >


      <h2 className="text-white text-2xl font-bold mb-6">

        Latest AI Detection

      </h2>




      <div className="flex flex-col xl:flex-row gap-8">



        <img

          src={new URL(
            detection.image_url || `/uploads/results/${detection.image_name}`,
            api.defaults.baseURL,
          ).toString()}

          alt={detection.issue}

          className="
          w-full
          xl:w-[500px]
          h-[350px]
          object-cover
          rounded-xl
          border
          border-gray-700
          "

        />




        <div className="space-y-5">



          <div>

            <p className="text-gray-400">
              Detected Issue
            </p>

            <h3 className="text-red-400 text-3xl font-bold">
              {detection.issue}
            </h3>

          </div>




          <div>

            <p className="text-gray-400">
              Confidence
            </p>

            <p className="text-green-400 text-xl font-semibold">
              {detection.confidence}%
            </p>

          </div>





          <div>

            <p className="text-gray-400">
              Severity
            </p>

            <p className="text-yellow-400 text-xl font-semibold">
              {detection.severity}
            </p>

          </div>





          <div>

            <p className="text-gray-400">
              Location
            </p>

            <p className="text-white text-xl">
              {detection.location}
            </p>

          </div>



        </div>


      </div>


    </div>


  );

}