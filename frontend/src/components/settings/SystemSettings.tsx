import { Settings2 } from "lucide-react";
import { systemSettings } from "../../data/settingsData";

export default function SystemSettings() {
  return (
    <div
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
        hover:scale-[1.02]
        hover:border-purple-500
        hover:shadow-[0_0_30px_rgba(168,85,247,0.30)]
        group
        cursor-pointer
      "
    >
      <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-purple-500/10 blur-3xl group-hover:bg-purple-500/20 transition-all"></div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">
          System Settings
        </h2>

        <Settings2
          size={24}
          className="text-purple-400 transition-all group-hover:rotate-12 group-hover:scale-125"
        />
      </div>

      <div className="space-y-4">
        {systemSettings.map((item) => (
          <div
            key={item.name}
            className="flex justify-between items-center border-b border-gray-700 pb-3"
          >
            <span className="text-gray-300">
              {item.name}
            </span>

            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                item.enabled
                  ? "bg-green-600 text-white"
                  : "bg-red-600 text-white"
              }`}
            >
              {item.enabled ? "Enabled" : "Disabled"}
            </span>
          </div>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-purple-400 transition-all duration-500 group-hover:w-full"></div>
    </div>
  );
}