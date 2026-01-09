import axios from 'axios';
export default function TaskList( {tasks, dispatch} ) {
    
    const handleRemove = (id) => {
        const userConfirm = window.confirm("Are you sure?")
        if(userConfirm){
            axios.delete(`http://localhost:5050/tasks/${id}`)
            .then((response) => {
                const data = response.data;
                dispatch({type: "remove_task", payload: data._id})
            })
            .catch((err) => {
                alert(err.message);
            })
        }
    }

    const handleStatusChange = (task) => {
        const formData = {
            status: task.status == "pending" ? "completed" : "pending"
        };
        axios.put(`http://localhost:5050/tasks/${task._id}`, formData)
            .then((response)=>{
                console.log(response.data);
                const data = response.data
                dispatch({type: "update_task", payload: data})
            })
            .catch((err) => {
                console.log(err);
            })
    }


    return(
        <div>
            {tasks.length == 0 && <p>No tasks found. Add your first task</p> }
            <ul>
                {tasks.map((ele) => {
                    return <li key={ele._id}>
                        <input type="checkbox" checked={ele.status == "completed"}
                        onChange={() => {handleStatusChange(ele)}}/>
                        {ele.status == "completed" ? <s>{ele.title}</s> : ele.title}
                    <button onClick={() => handleRemove(ele._id)}>remove</button></li>
                })}
            </ul>
        </div>
    )
}
