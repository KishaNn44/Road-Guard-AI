import {
  Upload,
  BarChart3,
  FileText,
  History,
  ArrowRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const actions = [
  {
    title: "Upload Image",
    description: "Upload road images for AI detection",
    icon: Upload,
    color: "text-cyan-400",
    path: "/upload",
  },
  {
    title: "Analytics",
    description: "View AI detection statistics",
    icon: BarChart3,
    color: "text-green-400",
    path: "/analytics",
  },
  {
    title: "Reports",
    description: "Generate detailed PDF reports",
    icon: FileText,
    color: "text-yellow-400",
    path: "/reports",
  },
  {
    title: "History",
    description: "Browse previous detections",
    icon: History,
    color: "text-pink-400",
    path: "/history",
  },
];

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl border border-gray-700 bg-[#111827] p-6">
      
      <h2 className="mb-6 text-2xl font-bold text-white">
        Quick Actions
      </h2>

      <div className="space-y-4">
        {actions.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              onClick={() => navigate(item.path)}
              className="
                group
                flex
                cursor-pointer
                items-center
                justify-between
                rounded-xl
                border
                border-gray-700
                bg-[#1F2937]
                p-4
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-cyan-500
                hover:shadow-[0_0_25px_rgba(34,211,238,0.20)]
              "
            >

              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-black/20 p-3">
                  <Icon
                    size={24}
                    className={item.color}
                  />
                </div>


                <div>
                  <h3 className="font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {item.description}
                  </p>
                </div>

              </div>


              <ArrowRight
                size={20}
                className="
                  text-gray-500
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                  group-hover:text-cyan-400
                "
              />

            </div>
          );
        })}
      </div>

    </div>
  );
}