import {useState} from "react"

function TaskInput({onAdd}) {
    const[value,setValue]=useState("")

    const handleSubmit=(e)=>{
        e.preventDefault()
        if(!value.trim()) return
        onAdd(value.trim())
        setValue("")
    }
    return(
        <form className="task-input" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Add an new task..."
                value={value}
                onChange={(e)=>setValue(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    )
}

export default TaskInput