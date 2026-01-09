//                     done using useReducer
// connected to backend folder assignment-taskMangApp
import { useEffect, useReducer} from 'react'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
import reducer from './Reducer'
import axios from 'axios'

export default function App() {
  const [tasks, dispatch] = useReducer(reducer, [])
  console.log(tasks)
  
  useEffect (() => {
    axios.get(`http://localhost:5050/tasks`)
    .then((response) => {
      const data = response.data
      console.log(data);
      dispatch({type: "fetch_tasks", payload: data})
    })
    .catch((err) => {
      console.log(err);
    })
  },[]);

  return (
    <>
      <div>
        <h1>Task App</h1>
        <h2>Task Length - {tasks.length}</h2>
        <TaskForm dispatch={dispatch}/>
        <TaskList tasks={tasks} dispatch={dispatch} />
      </div>
    </>
  )
}


//                          done useing iseState 


// import {useState, useEffect} from 'react'
// import TaskForm from './TaskForm'
// import TaskList from './TaskList'
// import axios from 'axios'
// export default function App() {
  
//   const [tasks, setTasks] = useState([])
  
//   useEffect (() => {
//     console.log("componet mounted")
//     axios.get('http://localhost:5050/tasks')
//     .then((response) => {
//       console.log(response.data)
//       const data = response.data
//       setTasks(data);
      
//     })
//     .catch((err) => {
//       console.log(err);
//     })
//   },[]);
  
//   const addTask = (taskObj) => { // handler function /call back
//         // console.log('addTask in app', taskObj)
//         // setTasks([..prevState, taskObj]); // updateFnc(newStateValue)
//         setTasks(prevState => [...prevState, taskObj]); 
//         //updatedFnc ((prevState) => { return [...prevState, taskObj]})
//     }
  
//   const removeTask = (id) => {
//     // const result = tasks.filter((ele) => ele._id != id)
//     //     setTasks(result);
//     setTasks((prevSate) => {
//       return prevSate.filter(ele => ele._id != id);
//     })
//   }

//   const updateTask = (task) => {
//     setTasks((prevState) => {
//       return prevState.map(ele => {
//         if(ele._id == task._id) {
//           return task;
//         } else {
//           return ele;
//         }
//       }) 
//     })
//   }

//   return (
//     <>
//       <div>
//         <h1>Task App</h1>
//         <h2>Task Length - {tasks.length}</h2>
//         <TaskForm addTask={addTask}/>
//         <TaskList tasks={tasks} removeTask={removeTask} updateTask={updateTask}/>
//       </div>
//     </>
//   )
// }