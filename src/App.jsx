// import './App.css'
// import { useState } from 'react'

// const MyTask = ({task}) =>{
//   return(
//     <li>{task.title}</li>
//   )
// }

// const App = () => {
//       // STATE: data that, when changed, makes React re-render
//   const [tasks, setTasks] = useState([
//     { id: 1, title: "Learn JS", done: true },
//     { id: 2, title: "Learn React", done: false },
//   ]);


//    console.log("Tasks:", tasks)

//   return (
//      <div>
//       <h1>TaskFlow</h1>
//       {tasks.length === 0 && <p>No tasks to show</p>}
//       <ul>
//        {tasks.map((task) => {
//         return(
//         <MyTask
//            key={task.id}
//            task={task}
//         />)
//        })}
//       </ul>
//     </div>
//   )
// }

// export default App




import { useState } from "react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between border p-3 rounded-lg mb-2">

      <div className="flex items-center gap-3">

        {/* Toggle task completion */}
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />

        {/* Access task title */}
        <span className={task.done ? "line-through text-gray-400" : ""}>
          {task.title}
        </span>

      </div>

      {/* Delete task */}
      <button
        onClick={() => onDelete(task.id)}
        className="text-red-500"
      >
        Delete
      </button>

    </div>
  );
}


const App = () =>  {

  // STATE: Store tasks
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn JavaScript", done: true },
    { id: 2, title: "Learn React", done: false },
  ]);

  // STATE: Store input value
  const [newTask, setNewTask] = useState("");


  // FUNCTION 1: Add task
  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask,
      done: false,
    };

    setTasks((prev) => [...prev, task]);

    setNewTask("");
  };


  // FUNCTION 2: Toggle task
  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  };


  // FUNCTION 3: Delete task
  const deleteTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };


  return (
    <div className="max-w-xl mx-auto mt-10 p-5">

      <h1 className="text-2xl font-bold mb-5">
        My Task Manager
      </h1>

      {/* ADD TASK FORM */}
      <form  onSubmit={addTask}  className="flex gap-2 mb-5">
       
        <input 
        type = "text"
        placeholder="Enter a new task"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        className="border rounded p-2 flex-1"
      />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>

      </form>


      {/* DISPLAY TASKS */}
      <div>

        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks available.</p>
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


      {/* TASK COUNT */}
      <p className="mt-4 text-gray-600">
        Total Tasks: {tasks.length}
      </p>

    </div>
  );
}


export default App;
