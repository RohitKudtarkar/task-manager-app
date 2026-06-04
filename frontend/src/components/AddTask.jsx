import {useState} from "react"
import { useNavigate } from "react-router-dom" 
import "../style/addtask.css"
export default function AddTask(){
    const [taskData,setTaskData]=useState({
        title:"",
        description:""
    });
    const navigate=useNavigate();
    const handleAddTask=async ()=>{
        console.log(taskData);
        let result= await fetch("http://localhost:3200/add-task",{
            method:"post",
            body:JSON.stringify(taskData),
            credentials:"include",
            headers:{
                "Content-Type":"application/json",
            }
        })
        result=await result.json()
        if(result.success){
            navigate("/")
            console.log("New task added");
        }else{
            console.log("Add task failed:",result)
            alert("Try after sometime")
        }
    }
    return(
        <div className="container">
            <h1>Add New Task</h1>
            
<label htmlFor="">Title</label>
<input onChange={(event)=>setTaskData({...taskData,title:event.target.value})} type="text" name="title" placeholder="Enter task title" />
<label htmlFor="">Description</label>
<textarea onChange={(event)=>setTaskData({...taskData,description:event.target.value})} rows={4} name="description" placeholder="Enter task description "
 id=""></textarea>  
 <button onClick={handleAddTask} className="submit">Add New Task</button>          
 
        </div>
    )
}