import { UserRound, BadgeCheck } from "lucide-react";
import { independentDeveloper } from "../../data/aboutData";

export default function IndependentDeveloperCard() {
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
        hover:scale-[1.01]
        hover:border-indigo-500
        hover:shadow-[0_0_35px_rgba(99,102,241,0.35)]
        group
      "
    >
      {/* Background Glow */}
      <div className="absolute -top-10 -right-10 h-36 w-36 rounded-full bg-indigo-500/10 blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-white">
          Independent Developer
        </h2>

        <UserRound
          size={30}
          className="text-indigo-400 transition-all duration-300 group-hover:rotate-12 group-hover:scale-125"
        />
      </div>

      <div className="max-w-md rounded-xl border border-gray-700 bg-[#0f172a] p-6 text-center transition-all duration-300 hover:border-indigo-400 hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(99,102,241,0.35)]">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-indigo-500/20 p-4">
            <BadgeCheck size={34} className="text-indigo-400" />
          </div>
        </div>

        <h3 className="text-xl font-bold text-white">{independentDeveloper.name}</h3>
        <p className="mt-2 font-medium text-indigo-400">{independentDeveloper.role}</p>
      </div>

      {/* Animated Bottom Line */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-indigo-400 transition-all duration-500 group-hover:w-full"></div>
    </div>
  );
}