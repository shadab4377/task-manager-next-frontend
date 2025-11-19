"use client";

import { api } from "@/src/lib/api";
import { Task } from "@/src/types/task";
import { useEffect, useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  // Fetch all tasks
  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  // Create task
  const createTask = async () => {
    if (!title.trim()) return;

    await api.post("/tasks", { title });
    setTitle("");
    loadTasks();
  };

  // Complete task
  const completeTask = async (id: number) => {
    await api.post(`/tasks/${id}/complete`);
    loadTasks();
  };

  // Delete task
  const deleteTask = async (id: number) => {
    await api.delete(`/tasks/${id}`);
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Task Manager</h1>

      {/* Task Input */}
      <div className="flex gap-2 mb-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 border rounded px-3 py-2"
          placeholder="New task..."
        />
        <button
          onClick={createTask}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="border p-3 rounded flex justify-between items-center"
          >
            <div>
              <span className={task.completed ? "line-through" : ""}>
                {task.title}
              </span>
            </div>

            <div className="flex gap-2">
              {!task.completed && (
                <button
                  onClick={() => completeTask(task.id)}
                  className="bg-green-600 text-white px-2 rounded"
                >
                  Done
                </button>
              )}

              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-600 text-white px-2 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
