const TaskStats = ({ totalTasks, completedTasks }) => {
  const remainingTasks = Math.max(0, totalTasks - completedTasks);
  const progress =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <section className="mb-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-4 backdrop-blur-sm">
      <div className="grid grid-cols-3 gap-3 text-center sm:text-left">
        <div className="rounded-xl bg-zinc-950/40 px-3 py-2.5">
          <p className="text-xs text-zinc-400">Total</p>
          <p className="mt-0.5 text-2xl font-semibold text-zinc-100">
            {totalTasks}
          </p>
        </div>

        <div className="rounded-xl bg-zinc-950/40 px-3 py-2.5">
          <p className="text-xs text-zinc-400">Remaining</p>
          <p className="mt-0.5 text-2xl font-semibold text-sky-300">
            {remainingTasks}
          </p>
        </div>

        <div className="rounded-xl bg-zinc-950/40 px-3 py-2.5">
          <p className="text-xs text-zinc-400">Completed</p>
          <p className="mt-0.5 text-2xl font-semibold text-emerald-300">
            {completedTasks}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-400">
          <span>Daily progress</span>
          <span className="font-medium text-emerald-300">{progress}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  );
};

export default TaskStats;
