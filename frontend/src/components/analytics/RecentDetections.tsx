import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/api";


interface Detection {
  id: number;
  image_name: string;
  image_url?: string;
  issue: string;
  confidence: number;
  severity: string;
  location: string;
}


export default function RecentDetections() {

  const navigate = useNavigate();

  const [detections, setDetections] = useState<Detection[]>([]);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);



  useEffect(() => {

    const fetchRecentDetections = async () => {

      try {

        const response = await api.get("/history/");

        setDetections(
          response.data.slice(0, 4)
        );


      } catch (error) {

        console.error(
          "Failed to load detections:",
          error
        );

      }

    };


    fetchRecentDetections();

  }, []);




  const getImageUrl = (item: Detection) => {

    return new URL(
      item.image_url || `/uploads/results/${item.image_name}`,
      api.defaults.baseURL,
    ).toString();

  };




  return (

    <div className="bg-[#111827] border border-gray-700 rounded-2xl p-6">


      <div className="flex items-center justify-between mb-6">


        <h2 className="text-white text-xl font-semibold">
          Recent AI Detections
        </h2>


        <button

          onClick={() => navigate("/history")}

          className="
          bg-blue-600
          hover:bg-blue-700
          px-4
          py-2
          rounded-lg
          text-white
          text-sm
          transition"

        >

          View All

        </button>


      </div>




      <div className="overflow-x-auto">


        <table className="w-full">


          <thead>

            <tr className="border-b border-gray-700 text-gray-400">


              <th className="text-left py-3 w-56">
                Image
              </th>


              <th className="text-left py-3">
                Road Issue
              </th>


              <th className="text-left py-3">
                Confidence
              </th>


              <th className="text-left py-3">
                Severity
              </th>


              <th className="text-left py-3">
                Location
              </th>


            </tr>


          </thead>




          <tbody>


            {detections.map((item) => (

              <tr

                key={item.id}

                className="
                border-b
                border-gray-800
                hover:bg-[#1f2937]
                transition"

              >



                <td className="py-4">


                  <img


                    src={getImageUrl(item)}


                    alt={item.issue}


                    onClick={() =>
                      setSelectedImage(
                        getImageUrl(item)
                      )
                    }


                    className="
                    w-48
                    h-32
                    rounded-xl
                    object-cover
                    border
                    border-gray-700
                    shadow-lg
                    cursor-pointer
                    hover:scale-105
                    transition-transform
                    duration-300
                    "


                    onError={(e) => {

                      e.currentTarget.src =
                        "https://via.placeholder.com/192x128?text=No+Image";

                    }}


                  />


                </td>





                <td className="py-4 text-red-400 font-semibold">

                  {item.issue}

                </td>





                <td className="py-4 text-green-400">

                  {item.confidence}%

                </td>





                <td className="py-4">


                  <span

                    className={`px-3 py-1 rounded-full text-xs font-semibold ${

                      item.severity === "High"

                      ? "bg-red-500/20 text-red-400"

                      : item.severity === "Medium"

                      ? "bg-yellow-500/20 text-yellow-400"

                      : "bg-green-500/20 text-green-400"

                    }`}

                  >

                    {item.severity}

                  </span>


                </td>





                <td className="py-4 text-gray-300">

                  {item.location}

                </td>



              </tr>


            ))}


          </tbody>


        </table>


      </div>






      {/* Full Screen Image Preview */}

      {selectedImage && (

        <div

          className="
          fixed
          inset-0
          bg-black/80
          backdrop-blur-sm
          flex
          items-center
          justify-center
          z-50
          p-8
          "

          onClick={() =>
            setSelectedImage(null)
          }

        >


          <img


            src={selectedImage}


            alt="Road Damage Preview"


            className="
            max-w-[90vw]
            max-h-[90vh]
            rounded-2xl
            shadow-2xl
            object-contain
            "


            onClick={(e) =>
              e.stopPropagation()
            }


          />



          <button


            onClick={() =>
              setSelectedImage(null)
            }


            className="
            absolute
            top-6
            right-8
            text-white
            text-5xl
            font-bold
            hover:text-red-400
            transition
            "


          >

            ×


          </button>


        </div>


      )}



    </div>

  );

}