import {useState, useEffect} from "react"
import { useNavigate,useParams } from "react-router-dom" 
import "../style/addtask.css"
export default function UpdateTask(){
    const [taskData,setTaskData]=useState({
        title:"",
        description:""
    });
    const navigate=useNavigate()
    const {id}=useParams()
console.log(id);
    useEffect(()=>{
        getTask(id)
    },[id])
    const getTask=async(id)=>{
        let response=await fetch(`http://localhost:3200/task/${id}`,{
            credentials:"include"
        });
        const data =await response.json();
        if (data.success) {
        setTaskData(data.result);   
    }

let task=await fetch("http://localhost:3200/task/"+id);
task=await task.json()
console.log(task)
if(task.result){
    setTaskData(task.result)
}


}
    
    const updateTask=async()=>{
    console.log("Function called",taskData);
    let task=await fetch("http://localhost:3200/update-task",{
        method:"put",
        body:JSON.stringify({
            _id:id,
            ...taskData
        }),
        headers:{
            "Content-Type":"application/json"
        },
        credentials:"include"
    });
    task=await task.json()
    if(task){
        navigate("/")
    }

}

    return(
        <div className="container">
            <h1>Update Task</h1>
            
<label htmlFor="">Title</label>
<input value={taskData?.title} onChange={(event)=>setTaskData({...taskData,title:event.target.value})} type="text" name="title" placeholder="Enter task title" />
<label htmlFor="">Description</label>
<textarea value={taskData?.description} onChange={(event)=>setTaskData({...taskData,description:event.target.value})} rows={4} name="description" placeholder="Enter task description "
 id=""></textarea>  
 <button onClick={updateTask} className="submit">Update Task</button>          
 
        </div>
    )
}