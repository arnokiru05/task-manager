function TaskItem({task, onComplete, onDelete}){
    return(
        <div className={`task-item ${task.completed?"completed":""}`}>
            <div className="task-left">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={()=>onComplete(task.id)}/>
                <span className="task-title">{task.title}</span>
            </div>
            <button
                className="delete-btn"
                onClick={()=>onDelete(task.id)}
            >
                Delete
            </button>
        </div>
    )
}

export default TaskItem
