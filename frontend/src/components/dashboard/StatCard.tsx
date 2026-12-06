type Props = {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
};

export default function StatCard({
  title,
  value,
  icon,
  color,
}: Props) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-slate-700
        bg-gradient-to-br
        from-slate-900
        to-slate-800
        p-6
        transition-all
        duration-300
        ease-in-out
        hover:-translate-y-2
        hover:scale-[1.03]
        hover:border-cyan-500
        hover:shadow-[0_0_30px_rgba(34,211,238,0.30)]
        cursor-pointer
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          -top-10
          -right-10
          h-32
          w-32
          rounded-full
          bg-cyan-500/10
          blur-3xl
          transition-all
          duration-300
          group-hover:bg-cyan-500/20
        "
      ></div>

      <div className="relative flex justify-between items-center">

        <div>

          <p className="text-slate-400 text-sm font-medium">
            {title}
          </p>

          <h2 className="text-4xl font-bold text-white mt-3">
            {value}
          </h2>

          <div className="mt-5 flex items-center gap-2">
            <span className="text-slate-500 text-xs">From saved detection records</span>
          </div>

        </div>

        <div
          className={`
            ${color}
            rounded-xl
            bg-slate-800
            p-4
            transition-all
            duration-300
            group-hover:rotate-6
            group-hover:scale-110
          `}
        >
          {icon}
        </div>

      </div>

      {/* Animated Bottom Line */}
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