import ProjectOverview from "../../components/about/ProjectOverview";
import TechStack from "../../components/about/TechStack";
import AIWorkflow from "../../components/about/AIWorkflow";
import IndependentDeveloperCard from "../../components/about/IndependentDeveloperCard";

export default function About() {
  return (
    <div className="space-y-10">

      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          About RoadGuard AI
        </h1>

        <p className="text-gray-400 mt-3 max-w-4xl leading-7">
          RoadGuard AI is a prototype for reviewing road images with a
          pothole-segmentation model and a separate accident-scene detector.
          It combines Computer Vision, saved inspection records, analytics,
          and an authority request log. Model findings require human review.
        </p>
      </div>

      {/* Project Overview */}
      <ProjectOverview />

      {/* Tech + Workflow */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <TechStack />
        <AIWorkflow />
      </div>

      {/* Independent developer */}
      <IndependentDeveloperCard />

      {/* Footer */}
      <div
        className="
          rounded-2xl
          border
          border-gray-700
          bg-gradient-to-r
          from-[#111827]
          to-[#1F2937]
          p-8
          text-center
          transition-all
          duration-300
          hover:border-cyan-500
          hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
        "
      >
        <h2 className="text-2xl font-bold text-white">
          Built for Innovation
        </h2>

        <p className="text-gray-400 mt-4 max-w-3xl mx-auto leading-7">
          RoadGuard AI demonstrates how computer-vision findings could
          support road-safety review. This prototype does not automatically
          dispatch responders; an authorized human must verify incidents
          and coordinate with the relevant services.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-cyan-300">
            React
          </span>

          <span className="rounded-full bg-green-500/20 px-4 py-2 text-green-300">
            FastAPI
          </span>

          <span className="rounded-full bg-yellow-500/20 px-4 py-2 text-yellow-300">
            YOLO models
          </span>

          <span className="rounded-full bg-amber-500/20 px-4 py-2 text-amber-300">
            Prototype weights
          </span>

          <span className="rounded-full bg-purple-500/20 px-4 py-2 text-purple-300">
            Computer Vision
          </span>
        </div>
      </div>

    </div>
  );
}