import { RotateCcw, Save } from "lucide-react";

export default function SaveSettings() {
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
        p-8
      "
    >
      <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl"></div>

      <h2 className="text-2xl font-bold text-white mb-2">
        Save Configuration
      </h2>

      <p className="text-gray-400 mb-8">
        Save your AI detection configuration. These settings will control
        the RoadGuard AI detection engine after backend integration.
      </p>

      <div className="flex flex-wrap gap-4">

        <button
          className="
            flex
            items-center
            gap-2
            px-6
            py-3
            rounded-xl
            bg-gray-700
            hover:bg-gray-600
            transition
            text-white
            font-semibold
          "
        >
          <RotateCcw size={20} />
          Reset
        </button>

        <button
          className="
            flex
            items-center
            gap-2
            px-6
            py-3
            rounded-xl
            bg-blue-600
            hover:bg-blue-700
            transition
            text-white
            font-semibold
            hover:scale-105
          "
        >
          <Save size={20} />
          Save Settings
        </button>

      </div>
    </div>
  );
}