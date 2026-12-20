
import { useTasks } from './hooks/useTasks';
import TaskForm from './hooks/TaskForm';
import './styles.css';
import TaskList from './hooks/TaskList';

export default function App() {
  
  const { tasks, addTask } = useTasks();

  return (
    <div className="app">
      <h1>TeamBoard</h1>

      <TaskForm addTask={addTask} />

      {tasks.length>0 && (
        <p>{tasks.length} tache(s) </p>
      )}
      <TaskList tasks={tasks} />
    </div>
  );
}
