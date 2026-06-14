

const StatsCard = ({ title, value, icon: Icon, className = "" }) => {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-[#161616] p-6 transition hover:border-violet-500/30 hover:bg-[#1b1b1b] ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
        <Icon size={22} className="text-gray-200" />
      </div>

      <p className="mt-8 text-sm text-gray-400">{title}</p>

      <h2 className="mt-2 text-4xl font-semibold text-white">{value}</h2>
    </div>
  );
};

export default StatsCard;
