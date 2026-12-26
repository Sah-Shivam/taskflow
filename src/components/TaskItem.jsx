const TaskItem = ({ task, onToggle, onDelete }) => {
  return (
    <div
      className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 backdrop-blur-sm transition-all duration-200 ${
        task.done
          ? "border-emerald-500/20 bg-emerald-500/[0.06]"
          : "border-zinc-800/80 bg-zinc-900/70 hover:border-emerald-400/30 hover:bg-zinc-900"
      }`}
    >
      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3.5">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          className="h-4.5 w-4.5 shrink-0 cursor-pointer rounded accent-emerald-400"
        />
        <span
          className={`break-words text-sm leading-relaxed transition-colors duration-200 sm:text-[15px] ${
            task.done
              ? "text-zinc-500 line-through decoration-emerald-500/40"
              : "text-zinc-100"
          }`}
        >
          {task.title}
        </span>
      </label>

      <button
        type="button"
        onClick={() => onDelete(task.id)}
        className="shrink-0 cursor-pointer rounded-xl px-2.5 py-1.5 text-xs font-medium text-zinc-500 transition-all duration-200 hover:bg-rose-500/10 hover:text-rose-300"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
