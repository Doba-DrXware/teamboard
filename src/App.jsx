import { useTasks } from './hooks/useTasks';
import './styles.css';

export default function App() {
  const { tasks } = useTasks();

  return (
    <div className="app">
      <h1>TeamBoard</h1>
      <p>{tasks.length} tache(s)</p>
    </div>
  );
}