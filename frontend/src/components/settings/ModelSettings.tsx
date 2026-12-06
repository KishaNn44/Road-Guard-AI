import { Cpu } from "lucide-react";
import { modelSettings } from "../../data/settingsData";

export default function ModelSettings() {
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
        ease-out
        hover:-translate-y-2
        hover:scale-[1.03]
        hover:border-cyan-400
        hover:shadow-[0_0_35px_rgba(6,182,212,0.45)]
        cursor-pointer
        group
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          -top-10
          -right-10
          h-28
          w-28
          rounded-full
          bg-cyan-500/10
          blur-3xl
          transition-all
          duration-500
          group-hover:bg-cyan-500/30
        "
      ></div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2
          className="
            text-2xl
            font-bold
            text-white
            transition-all
            duration-300
            group-hover:text-cyan-300
          "
        >
          AI Model Settings
        </h2>

        <Cpu
          size={24}
          className="
            text-cyan-400
            transition-all
            duration-300
            group-hover:rotate-12
            group-hover:scale-125
          "
        />
      </div>

      {/* Content */}
      <div className="space-y-5">
        <div className="flex justify-between">
          <span className="text-gray-400">Model</span>
          <span className="text-cyan-400 font-semibold">
            {modelSettings.model}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">Emergency Model</span>
          <span className="text-purple-400 font-semibold">
            {modelSettings.secondaryModel}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">
            Confidence Threshold
          </span>

          <span className="text-green-400 font-semibold">
            {modelSettings.confidence}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">
            IoU Threshold
          </span>

          <span className="text-yellow-400 font-semibold">
            {modelSettings.iou}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">
            Image Size
          </span>

          <span className="text-purple-400 font-semibold">
            {modelSettings.imageSize}px
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">
            GPU Acceleration
          </span>

          <span
            className={`font-semibold ${
              modelSettings.gpu
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {modelSettings.gpu ? "Enabled" : "Disabled"}
          </span>
        </div>
      </div>

      {/* Bottom Glow Line */}
      <div
        className="
          absolute
          bottom-0
          left-0
          h-1
          w-0
          bg-cyan-400
          transition-all
          duration-500
          group-hover:w-full
        "
      ></div>
    </div>
  );
}