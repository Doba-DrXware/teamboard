
import { useState } from 'react';

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState('');
  const [showError, setShowError] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()){
      setShowError(true);
    return;
    }

    setShowError(false);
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
        onChange={(event) => {
        setTitle(event.target.value);
        setShowError(false);
        }}
        placeholder="Saisir une tâche..."
      />

      {showError && (
        <p className="error-message">
          Veuillez saisir une tache avant de continuer
        </p>
      )}

      <button
      type="submit">
        Ajouter
      </button>
    </form>
  );
}
