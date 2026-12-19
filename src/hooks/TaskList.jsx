export default function
TaskList({tasks}){
    if (task.length === 0){
        return <p>Aucunes tache</p>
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