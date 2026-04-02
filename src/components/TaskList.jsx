import TaskItem from "./TaskItem"

function TaskList({tasks, onComplete,onDelete}){
    if(tasks.length===0){
        return(
            <div className="empty-state">
                <p>No tasks yet. Add one above.</p>
            </div>
        )
    }
    return (
        <div className="task-list">
            {tasks.map(task=>(
                <TaskItem  
                    key={task.id}
                    task={task}
                    onComplete={onComplete}
                    onDelete={onDelete}
                />
            ))}
        </div>
    )
}

export default TaskList