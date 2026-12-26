import { useState } from "react";

const AddTaskForm = ({ onAdd }) => {
  // The typed text is only needed HERE, so it lives here
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (title === "") return;

    onAdd(title); // report UP to the parent
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-5 flex items-center gap-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-2 backdrop-blur-sm transition-all duration-200 focus-within:border-emerald-400/40 focus-within:ring-2 focus-within:ring-emerald-400/15"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What would you like to accomplish?"
        className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
      />
      <button
        type="submit"
        className="shrink-0 cursor-pointer rounded-xl bg-emerald-400/90 px-4 py-2 text-sm font-medium text-slate-950 transition-all duration-200 hover:bg-emerald-300 active:scale-[0.97]"
      >
        + Add
      </button>
    </form>
  );
};

export default AddTaskForm;
