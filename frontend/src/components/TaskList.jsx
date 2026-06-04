import React, { Fragment, useEffect, useState } from "react"
import "../style/tasklist.css"
import { Link, useLocation } from "react-router-dom";

export default function TaskList(){
    const [taskData, setTaskData]=useState([]);
    const [selectedTask, setSelectedTask]=useState([]);
    const location=useLocation();
    useEffect(()=>{
        getListData();
    },[location]);

    const getListData=async()=>{
        let tasklist=await fetch("http://localhost:3200/tasks",{
            credentials:"include"
        });
         
    
        tasklist=await tasklist.json();
        if(tasklist.success){
            console.log("Setting taskData:",tasklist.result);
            setTaskData(tasklist.result)
        }
    }
    const deleteTask=async(id)=>{
          let item = await fetch("http://localhost:3200/delete/" + id, { method: "delete", credentials:"include" });
         
    
        item=await item.json();
        if(item.success){
            getListData();
        }else{
            alert("Try after sometime")
        }
    }
    const selectAll=(event)=>{
        if(event.target.checked){
        let items=taskData.map((item)=>item._id)
        setSelectedTask(items)
    }
    else{
             setSelectedTask([])
    }
    }
    const selectSingleItem=(id)=>{
        console.log(id)
        if(selectedTask.includes(id)){
            let items=selectedTask.filter((item)=>item!==id);
            setSelectedTask(items)
        }
        else{
            setSelectedTask([id,...selectedTask])
        }
    }
        const deleteMultiple=async()=>{
            console.log(selectedTask)
             let item = await fetch("http://localhost:3200/delete-multiple/", 
                { 
                    credentials:"include",
                    method: "delete" ,
                    body:JSON.stringify(selectedTask),
                    headers:{
                        "Content-Type":"application/json"
                    }

                });
         
    
        item=await item.json();
        if(item.success){
            getListData();
        }else{
            alert("Try after sometime")
        }
        }
    
    
    return(
<div className="tasklist-container">
    <h1>Task List</h1>
    <button onClick={deleteMultiple} className="delete-item delete-multiple">Delete</button>
    <ul className="task-list">
        <li className="tasklist-header"><input onChange={selectAll} type="checkbox" /></li>
        <li className="tasklist-header">Sr. No </li>
        <li className="tasklist-header">Title</li>
        <li className="tasklist-header">Description</li>
        <li className="tasklist-header">Action</li>
        {
            taskData && taskData.map((item, index)=>(
<Fragment key={item._id}>
    <li className="tasklist-item"><input onChange={()=>selectSingleItem(item._id)} checked={selectedTask.includes(item._id)}type="checkbox" /></li>
        <li className="tasklist-item">{index+1}</li>
        <li className="tasklist-item">{item.title}</li>
        <li className="tasklist-item">{item.description}</li>
        <li className="tasklist-item"><button onClick={()=>deleteTask(item._id)}  className="delete-item">Delete</button>
        <Link to={"update/"+item._id} className="update-item">Update</Link>
        </li>
</Fragment>
            ))
        }
    </ul>
</div>
    )
}
