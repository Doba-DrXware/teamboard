
import { useTasks } from './hooks/useTasks';
import TaskForm from './hooks/TaskForm';
import './styles.css';

export default function App() {
  const { tasks, addTask } = useTasks();

  return (
    <div className="app">
      <h1>TeamBoard</h1>

      <TaskForm addTask={addTask} />

      <p>{tasks.length} tache(s)</p>
    </div>
  );
}
