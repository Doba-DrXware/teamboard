export default function
TaskList({tasks}){
    if (tasks.length === 0){
        return <p>Aucunes tache</p>;
    }
    return(
        <ul>
            {tasks.map((task)=>(
                <li key={task.id}>
                    {task.title}
                </li>
            ))}
        </ul>
    );
}