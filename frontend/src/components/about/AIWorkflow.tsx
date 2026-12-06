import { workflow } from "../../data/aboutData";
import { ArrowDown, BrainCircuit } from "lucide-react";

export default function AIWorkflow() {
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
        transition-all
        duration-300
        hover:-translate-y-2
        hover:scale-[1.02]
        hover:border-green-500
        hover:shadow-[0_0_35px_rgba(34,197,94,0.35)]
        group
      "
    >
      {/* Background Glow */}
      <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-green-500/10 blur-3xl group-hover:bg-green-500/20 transition-all"></div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white">
          AI Detection Workflow
        </h2>

        <BrainCircuit
          size={28}
          className="text-green-400 transition-all duration-300 group-hover:rotate-12 group-hover:scale-125"
        />
      </div>

      {/* Workflow Steps */}
      <div className="space-y-4">
        {workflow.map((step, index) => (
          <div key={step}>
            <div
              className="
                flex
                items-center
                gap-4
                rounded-xl
                border
                border-gray-700
                bg-[#0f172a]
                p-4
                transition-all
                duration-300
                hover:border-green-400
                hover:translate-x-2
              "
            >
              <div
                className="
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  bg-green-500
                  text-black
                  font-bold
                "
              >
                {index + 1}
              </div>

              <span className="text-gray-200 font-medium">
                {step}
              </span>
            </div>

            {index < workflow.length - 1 && (
              <div className="flex justify-center py-2">
                <ArrowDown className="text-green-400" size={18} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-green-400 transition-all duration-500 group-hover:w-full"></div>
    </div>
  );
}