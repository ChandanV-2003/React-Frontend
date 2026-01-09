import {useState} from 'react'
import axios from 'axios'
export default function TaskForm(props) {
    const [title, setTitle] =useState("")
    const [description, setDescription] = useState("")
    const [serverError, setServerError] = useState(null)
    const [clientErrors, setClientErrors] = useState({
        title: '',
        description: ''
    })
    const handleSubmit = (e) => {
        e.preventDefault()
        const errors = {}
        const taskObj = {
            title: title,
            description: description,
            status: 'pending'
        }
        console.log('task obj', taskObj)

        if(title.trim().length == 0) {
            errors.title = "title is required";
        }
        if(description.trim().length == 0) {
            errors.description = "description is required";
        }
        console.log(errors);
        
        if(Object.keys(errors).length != 0) {
            setClientErrors(errors);
        } else {
            axios.post('http://localhost:5050/tasks', taskObj)
        .then((response) => {
            console.log(response.data);
            const data = response.data;
            props.dispatch({type: "add_task", payload: data});
            setTitle('');
            setDescription('');
            setServerError(null);
            setClientErrors({});
        })
        .catch((err) => {
            console.log(err.response.data);
            
            setServerError(err.response.data);
        })
        }

        // props.addTask(taskObj); // invoking the add function
        // setTitle('')
    }
    return(
        <div>
            <h3>Add Task</h3>
            { serverError && <p style={{color: 'red'}}> {serverError.error} </p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <input type="text" 
                    placeholder="Enter Task"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    onBlur = {() => {
                        if(title.trim().length == 0){
                            setClientErrors({...clientErrors, title: 'title is required'})
                        }
                    }}
                    />
                    {clientErrors.title && <span style={{color: 'red'}}>{clientErrors.title}</span>}
                </div>
                <div>
                <textarea placeholder="enter description" 
                          value={description} 
                          onChange={e => setDescription(e.target.value)}>
                          onBlur = {() => {
                        if(description.trim().length == 0){
                            setClientErrors({...clientErrors, description: 'description is required'})
                        }
                    }}
                </textarea>
                { clientErrors.description && <span style={{color: 'red'}}> {clientErrors.description} </span>}
                </div>
                <div>
                    <input type="submit"/>
                </div>
            </form>
        </div>
    )
}