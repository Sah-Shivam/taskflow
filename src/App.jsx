import { useState } from "react";
import TaskStats from "./components/TaskStats";
import AddTaskForm from "./components/AddTaskForm";
import FilterButtons from "./components/FilterButtons";
import TaskList from "./components/TaskList";

const App = () => {
  // STATE: the two things the user changes
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn JS", done: true },
    { id: 2, title: "Learn React", done: false },
  ]);
  const [filter, setFilter] = useState("all");

  // ACTIONS
  const addTask = (title) =>
    setTasks([...tasks, { id: Date.now(), title, done: false }]);

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) =>
    setTasks(tasks.filter((t) => t.id !== id));

  // DERIVED: calculated on every render, never stored in state
  const visibleTasks = tasks.filter((t) => {
    console.log("filter",filter);
    console.log("done",t.done);
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });
  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-zinc-950 to-slate-950 px-4 py-12 text-zinc-100 sm:py-16">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-xl">
        {/* HEADER */}
        <header className="mb-8 text-center sm:text-left">
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium tracking-wider text-emerald-300 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Calm &amp; focused
          </p>

          <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            Task<span className="text-emerald-300">Flow</span>
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            Clear your mind, focus on one gentle step at a time.
          </p>
        </header>

        <TaskStats
          totalTasks={tasks.length}
          completedTasks={doneCount}
        />

        <AddTaskForm onAdd={addTask} />

        <FilterButtons filter={filter} onChange={setFilter} />

        <TaskList
          tasks={visibleTasks}
          totalCount={tasks.length}
          doneCount={doneCount}
          filter={filter}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />

        {/* FOOTER */}
        <footer className="mt-10 text-center text-xs tracking-wide text-zinc-500">
          Steady progress over perfection.
        </footer>
      </div>
    </div>
  );
};

export default App;
