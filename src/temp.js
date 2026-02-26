import React from "react";

function TodoApp() {
  const [todos, setTodos] = React.useState(["Learn React", "Practice Components"]);
  const [input, setInput] = React.useState("");

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([...todos, input]);
    setInput("");
  };

  const removeTodo = (index) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">Beginner React Todo App</h1>

      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 rounded"
          placeholder="Enter todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={addTodo}
        >
          Add
        </button>
      </div>

      <div className="w-full max-w-md bg-white shadow p-4 rounded">
        {todos.length === 0 && <p className="text-gray-500">No tasks yet!</p>}
        {todos.map((todo, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-2 border-b"
          >
            <span>{todo}</span>
            <button className="text-red-500" onClick={() => removeTodo(index)}>
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoApp;
