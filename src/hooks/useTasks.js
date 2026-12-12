import { useState, useEffect } from 'react';

const STORAGE_KEY = 'teamboard.tasks';

const initialTasks = [
  {
    id: '1',
    title: 'Bienvenue sur TeamBoard',
    done: false,
    priority: 'medium',
    dueDate: null,
    tags: [],
    createdAt: Date.now()
  },
  {
    id: '2',
    title: 'Decouvrir le projet',
    done: false,
    priority: 'medium',
    dueDate: null,
    tags: [],
    createdAt: Date.now()
  },
];

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : initialTasks;
  } catch {
    return initialTasks;
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const addTask = (title) => {
    if (!title.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: title.trim(),
        done: false,
        priority: 'medium',
        dueDate: null,
        tags: [],
        createdAt: Date.now(),
      },
    ]);
  };

  const removeTask = (id) => {
    setTasks((prev) =>
      prev.filter((t) => t.id !== id)
    );
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const updateTask = (id, patch) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...patch } : t
      )
    );
  };

  return {
    tasks,
    addTask,
    removeTask,
    toggleTask,
    updateTask
  };
}