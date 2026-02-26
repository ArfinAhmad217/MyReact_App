import { useState } from "react";

export default function BeginnerReactApp() {
  const [count, setCount] = useState(0);
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask() {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  }

  function deleteTask(index) {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md space-y-6">
        
        <h1 className="text-2xl font-bold text-center">🚀 My First React App</h1>

        {/* Counter Section */}
        <div className="text-center space-y-3">
          <h2 className="text-xl font-semibold">Counter</h2>
          <p className="text-lg">Count: {count}</p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => setCount(count + 1)}
              className="px-4 py-2 rounded-xl bg-black text-white"
            >
              +
            </button>
            <button
              onClick={() => setCount(count - 1)}
              className="px-4 py-2 rounded-xl bg-black text-white"
            >
              -
            </button>
          </div>
        </div>

        <hr />

        {/* Todo Section */}
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-center">Todo List</h2>

          <div className="flex gap-2">
            <input
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter a task"
              className="border rounded-xl px-3 py-2 w-full"
            />
            <button
              onClick={addTask}
              className="px-4 py-2 rounded-xl bg-black text-white"
            >
              Add
            </button>
          </div>

          <ul className="space-y-2">
            {tasks.map((t, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gray-200 px-3 py-2 rounded-xl"
              >
                {t}
                <button
                  onClick={() => deleteTask(index)}
                  className="text-sm bg-red-500 text-white px-2 py-1 rounded-lg"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
