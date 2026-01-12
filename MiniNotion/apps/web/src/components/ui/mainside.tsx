import { useEffect, useState } from "react";
import Task from "./task";
import AddHeader from "./addheader";
import { apiFetch } from "../../lib/api";
import type { ListItem } from "../../pages/ui";

type TodoApi = {
  id: string;
  title: string;
  completed: boolean;
  listId: string;
};

type TaskUI = TodoApi & { editing: boolean };

export default function MainSide({ selectedList }: { selectedList: ListItem | null }) {
  const [tasks, setTasks] = useState<TaskUI[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function loadTodos(listId: string) {
    setErr(null);
    setLoading(true);
    try {
      const todos = await apiFetch<TodoApi[]>(`/api/lists/${listId}/todos`);
      setTasks(todos.map((t) => ({ ...t, editing: false })));
    } catch (e: any) {
      setErr(e.message || "Failed to load todos");
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!selectedList) {
      setTasks([]);
      return;
    }
    loadTodos(selectedList.id);
  }, [selectedList?.id]);

  async function addTask() {
    if (!selectedList) return;

    const created = await apiFetch<TodoApi>(`/api/lists/${selectedList.id}/todos`, {
      method: "POST",
      body: JSON.stringify({ title: "Edit this" }),
    });

    setTasks((prev) => [
      { ...created, editing: true },
      ...prev.map((t) => ({ ...t, editing: false })),
    ]);
  }

  async function toggleCompleted(id: string) {
    let nextCompleted = false;

    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          nextCompleted = !t.completed;
          return { ...t, completed: nextCompleted };
        }
        return t;
      })
    );

    try {
      await apiFetch<TodoApi>(`/api/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed: nextCompleted }),
      });
    } catch {
      // rollback
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
    }
  }

  function toggleEditing(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, editing: !t.editing } : { ...t, editing: false }
      )
    );
  }

  async function updateTitle(id: string, newTitle: string) {
    const cleaned = newTitle.trim();
    const safeTitle = cleaned === "" ? "Untitled" : cleaned;

    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title: safeTitle } : t)));

    try {
      await apiFetch<TodoApi>(`/api/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ title: safeTitle }),
      });
    } catch {
      if (selectedList) loadTodos(selectedList.id);
    }
  }

  async function deleteTask(id: string) {
    const snapshot = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== id));

    try {
      await apiFetch(`/api/todos/${id}`, { method: "DELETE" });
    } catch {
      setTasks(snapshot);
    }
  }

  return (
    <div className="basis-5/6 px-20 py-1">
      <div className="flex flex-col">
        <div className="flex justify-between items-center w-full basis-1/6 mt-10 mb-7">
          <AddHeader
            title={selectedList ? `${selectedList.name}` : "Select a list first"}
            titleSize="text-4xl"
            iconsize="size-10"
            color="text-black"
            addTask={addTask}
          />
          <img src="logo.png" alt="Logo" className="h-20 w-auto" />
        </div>

        <div className="bg-gray-100 w-full basis-5/6 rounded-lg p-6 h-96 overflow-auto">
          {!selectedList ? (
            <p className="text-gray-600"></p>
          ) : loading ? (
            <p className="text-gray-600">Loading tasks...</p>
          ) : err ? (
            <p className="text-red-600">{err}</p>
          ) : (
            <ul className="flex flex-col gap-4">
              {tasks.map((task) => (
                <Task
                  key={task.id}
                  name={task.title}
                  checked={task.completed}
                  editable={task.editing}
                  onToggleComplete={() => toggleCompleted(task.id)}  
                  onToggleEdit={() => toggleEditing(task.id)}       
                  onTitleChange={(newTitle) => updateTitle(task.id, newTitle)}
                  onDelete={() => deleteTask(task.id)}            
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
