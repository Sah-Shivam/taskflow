import { useState } from "react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-4 mb-3 hover:border-yellow-500/50 transition">

      <div className="flex items-center gap-3 min-w-0">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
          className="h-5 w-5 shrink-0 accent-yellow-400 cursor-pointer"
        />

        <span
          className={`break-words text-sm sm:text-base ${
            task.done
              ? "line-through text-zinc-500"
              : "text-zinc-100"
          }`}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="shrink-0 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
      >
        Delete
      </button>
    </div>
  );
}

const App = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn JavaScript", done: true },
    { id: 2, title: "Learn React", done: false },
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask.trim(),
      done: false,
    };

    setTasks((prev) => [...prev, task]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  const completedTasks = tasks.filter((task) => task.done).length;

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-10 text-white">

      <div className="mx-auto max-w-xl">

        {/* HEADER */}
        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold tracking-widest text-yellow-400 uppercase">
            Stay focused. Keep moving.
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Task<span className="text-yellow-400">Flow.</span>
          </h1>

          <p className="mt-3 text-sm text-zinc-400">
            Organize your day, one task at a time.
          </p>
        </header>

        {/* TASK SUMMARY */}
        <div className="mb-6 grid grid-cols-2 gap-3">

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-sm text-zinc-400">Total Tasks</p>
            <p className="mt-1 text-3xl font-bold text-yellow-400">
              {tasks.length}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-sm text-zinc-400">Completed</p>
            <p className="mt-1 text-3xl font-bold text-yellow-400">
              {completedTasks}
            </p>
          </div>

        </div>

        {/* ADD TASK */}
        <form
          onSubmit={addTask}
          className="mb-8 flex gap-2 rounded-2xl border border-zinc-800 bg-zinc-900 p-2"
        >
          <input
            type="text"
            placeholder="What needs to be done?"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500"
          />

          <button
            type="submit"
            className="rounded-xl bg-yellow-400 px-5 py-2 font-semibold text-zinc-950 transition hover:bg-yellow-300 active:scale-95"
          >
            + Add
          </button>
        </form>

        {/* TASK LIST */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Tasks</h2>

            <span className="rounded-full bg-yellow-400/10 px-3 py-1 text-xs font-medium text-yellow-400">
              {completedTasks} / {tasks.length} done
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/50 px-4 py-10 text-center">
              <p className="text-2xl">✨</p>
              <p className="mt-3 font-medium text-zinc-300">
                All clear!
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                Add a task to get started.
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))
          )}
        </div>

        {/* FOOTER */}
        <p className="mt-8 text-center text-xs text-zinc-600">
          Small steps. Big progress.
        </p>

      </div>
    </div>
  );
};

export default App;

