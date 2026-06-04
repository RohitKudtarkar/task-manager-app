import {useEffect,useState} from "react"

import "../style/addtask.css"
import { Link, useNavigate } from "react-router-dom"
export default function SignUp(){
   const [userData,setUserData]=useState({
    name:"",
    email:"",
    password:"",
   })
   const navigate=useNavigate();
    useEffect(()=>{
       if(localStorage.getItem("login")){
             navigate("/")
       }
      })
   const handleSignUp=async()=>{
    console.log("Signing up:",userData)
    let result= await fetch("http://localhost:3200/signup",{
            method:"post",
            body:JSON.stringify(userData),
            headers:{
                "Content-Type":"application/json",
            }
        })
        result=await result.json()
          console.log("Signup result:", result)
        if(result.success){
            document.cookie="token="+result.token
            localStorage.setItem("token", result.token)
            console.log("Token saved:", result.token)
            navigate("/")
        }else{
            alert(result.msg)
        }
   }
    return(
        <div className="container">
            <h1>Sign Up</h1>
            
<label htmlFor="">Name</label>
<input onChange={(event)=>setUserData({...userData,name:event.target.value})}
 type="text" name="title" placeholder="Enter name" />

<label htmlFor="">Email</label>
<input onChange={(event)=>setUserData({...userData,email:event.target.value})}
type="text" placeholder="Enter email" />

<label htmlFor="">Password</label>
<input onChange={(event)=>setUserData({...userData,password:event.target.value})}
type="password" placeholder="Enter password" />




 <button  onClick={handleSignUp}  className="submit">Sign Up</button>          
 <Link className="link" to="/login">Login</Link>
        </div>
    )
}