import { techStack } from "../../data/aboutData";
import { Code2 } from "lucide-react";

export default function TechStack() {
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
        hover:border-blue-500
        hover:shadow-[0_0_35px_rgba(59,130,246,0.35)]
        group
      "
    >
      {/* Glow */}
      <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-all"></div>

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">
          Technology Stack
        </h2>

        <Code2
          size={28}
          className="text-blue-400 transition-all duration-300 group-hover:rotate-12 group-hover:scale-125"
        />
      </div>

      {/* Technologies */}
      <div className="grid grid-cols-1 gap-5">
        {techStack.map((tech) => (
          <div
            key={tech.name}
            className="
              rounded-xl
              border
              border-gray-700
              bg-[#0f172a]
              p-5
              transition-all
              duration-300
              hover:border-blue-400
              hover:translate-x-2
              hover:bg-[#162033]
            "
          >
            <h3 className={`text-lg font-bold ${tech.color}`}>
              {tech.name}
            </h3>

            <p className="text-gray-400 text-sm mt-2">
              {tech.description}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-400 transition-all duration-500 group-hover:w-full"></div>
    </div>
  );
}