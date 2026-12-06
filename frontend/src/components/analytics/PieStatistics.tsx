import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import api from "../../api/api";


interface DamageData {

  name: string;

  value: number;

}



export default function PieStatistics() {


  const [damageData, setDamageData] = useState<DamageData[]>([]);



  useEffect(() => {


    const fetchAnalytics = async () => {


      try {


        const response = await api.get("/analytics/");


        const data = response.data;



        setDamageData([

          {
            name: "Potholes",
            value: data.potholes,
          },


          {
            name: "Accident-scene flags",
            value: data.accident_flags,
          },

        ]);



      } catch(error){


        console.error(
          "Failed to load damage statistics:",
          error
        );


      }


    };



    fetchAnalytics();



  }, []);





  const COLORS = [

    "#EF4444",

    "#A855F7",

  ];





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

        Damage Distribution

      </h2>





      <div className="h-[350px]">


        <ResponsiveContainer
          width="100%"
          height="100%"
        >


          <PieChart>


            <Pie

              data={damageData}

              dataKey="value"

              nameKey="name"

              outerRadius={120}

              label

            >


              {
                damageData.map(
                  (_,index)=>(

                    <Cell

                      key={index}

                      fill={
                        COLORS[index % COLORS.length]
                      }

                    />

                  )
                )
              }


            </Pie>




            <Tooltip />


            <Legend />



          </PieChart>



        </ResponsiveContainer>



      </div>




    </div>


  );

}