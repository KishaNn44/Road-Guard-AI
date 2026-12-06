import { Cpu } from "lucide-react";
import { projectInfo } from "../../data/aboutData";

export default function ProjectOverview() {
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
        hover:border-cyan-400
        hover:shadow-[0_0_35px_rgba(6,182,212,0.35)]
        group
      "
    >
      <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl group-hover:bg-cyan-500/20 transition-all"></div>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">
          {projectInfo.title}
        </h2>

        <Cpu
          size={34}
          className="text-cyan-400 transition-all group-hover:rotate-12 group-hover:scale-125"
        />
      </div>

      <p className="text-gray-300 leading-8">
        {projectInfo.description}
      </p>

      <div className="mt-8 flex justify-between items-center">

        <span className="text-cyan-400 font-semibold">
          {projectInfo.version}
        </span>

        <span className="text-gray-500">
          Individual Project
        </span>

      </div>

      <div className="absolute bottom-0 left-0 h-1 w-0 bg-cyan-400 transition-all duration-500 group-hover:w-full"></div>
    </div>
  );
}