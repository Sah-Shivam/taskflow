const FILTERS = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "done", label: "Done" },
];

const FilterButtons = ({ filter, onChange }) => {
  return (
    <div className="mb-6 inline-flex w-full rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-1 backdrop-blur-sm">
      {FILTERS.map(({ id, label }) => {
        const isActive = filter === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={`flex-1 cursor-pointer rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 ${
              isActive
                ? "border border-emerald-400/30 bg-emerald-400/15 text-emerald-300 shadow-sm"
                : "border border-transparent text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
};

export default FilterButtons;
