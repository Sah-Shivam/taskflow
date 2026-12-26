import TaskItem from "./TaskItem";

const EMPTY_MESSAGES = {
  all: {
    icon: "🌿",
    title: "All clear",
    text: "Take a breath or add a new task when you're ready.",
  },
  active: {
    icon: "✨",
    title: "Nothing pending",
    text: "You're completely caught up for now.",
  },
  done: {
    icon: "🕊️",
    title: "No completed tasks yet",
    text: "Check off a task and watch your progress grow.",
  },
};

const TaskList = ({ tasks, totalCount, doneCount, filter, onToggle, onDelete }) => {
  const empty = EMPTY_MESSAGES[filter] ?? EMPTY_MESSAGES.all;

  return (
    <section>
      <div className="mb-3.5 flex items-center justify-between px-1">
        <h2 className="text-sm font-medium tracking-wide text-zinc-300">
          Your Tasks
        </h2>

        <span className="rounded-full border border-zinc-800 bg-zinc-900/80 px-2.5 py-0.5 text-xs text-zinc-400">
          <span className="font-medium text-emerald-300">{doneCount}</span> /{" "}
          {totalCount} done
        </span>
      </div>

      {tasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 px-6 py-12 text-center backdrop-blur-sm">
          <p className="text-2xl">{empty.icon}</p>
          <p className="mt-3 text-sm font-medium text-zinc-200">{empty.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-zinc-500">
            {empty.text}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default TaskList;
