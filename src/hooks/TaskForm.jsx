
import { useState } from 'react';

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) return;

    addTask(title);
    setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <label htmlFor="task-title">
        Nouvelle tâche
      </label>

      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Saisir une tâche..."
      />

      <button type="submit">
        Ajouter
      </button>
    </form>
  );
}
