"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const loadTodos = async () => {
    setTodos(await api("/todos"));
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    await api("/todos", "POST", { title });
    setTitle("");
    loadTodos();
  };

  const toggleTodo = async (id) => {
    await api(`/todos/${id}`, "PUT");
    loadTodos();
  };

  const deleteTodo = async (id) => {
    await api(`/todos/${id}`, "DELETE");
    loadTodos();
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* HEADER */}
      <header className="py-16 text-center bg-gradient-to-r from-red-600 via-pink-600 to-orange-500 shadow-[0_0_40px_rgba(255,0,0,0.4)]">
        <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-lg">
          Todo App
        </h1>
        <p className="mt-3 text-lg opacity-90">
          Simple. Fast. PostgreSQL powered.
        </p>
      </header>

      {/* CONTENT */}
      <section className="max-w-3xl mx-auto mt-12 px-6">
        {/* INPUT BAR */}
        <div className="flex gap-4 mb-10">
          <input
            className="flex-1 p-4 rounded-lg bg-gray-800 border border-gray-700
                       text-white text-lg placeholder-gray-400
                       focus:outline-none focus:ring-4 focus:ring-red-500/50
                       shadow-[0_0_15px_rgba(255,0,0,0.2)]"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you need to do?"
          />

          <button
            onClick={addTodo}
            className="px-8 rounded-lg font-bold text-lg
                       bg-gradient-to-r from-red-600 to-pink-600
                       hover:from-red-500 hover:to-pink-500
                       shadow-[0_0_25px_rgba(255,0,0,0.6)]
                       hover:shadow-[0_0_40px_rgba(255,0,0,0.9)]
                       transition-all duration-200"
          >
            + Add
          </button>
        </div>

        {/* TODO LIST */}
        <div className="space-y-4">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex justify-between items-center
                         p-5 rounded-xl
                         bg-gradient-to-r from-gray-800 to-gray-900
                         border border-gray-700
                         shadow-lg
                         hover:shadow-[0_0_25px_rgba(255,0,0,0.3)]
                         transition-all"
            >
              <span
                onClick={() => toggleTodo(todo.id)}
                className={`text-lg cursor-pointer select-none ${
                  todo.completed
                    ? "line-through opacity-50"
                    : "hover:text-red-400"
                }`}
              >
                {todo.title}
              </span>

              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-red-400 hover:text-red-300
                           hover:scale-110 transition-transform"
              >
                ✕
              </button>
            </div>
          ))}

          {todos.length === 0 && (
            <p className="text-center text-gray-400 mt-10">
              No todos yet. Add something above.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
