import {useEffect, useState} from "react"
import {Link, useNavigate}  from "react-router-dom"
import "../style/addtask.css"
export default function Login(){
   const [userData,setUserData]=useState({
    email:"",
    password:"",
   });
   const navigate=useNavigate();
   useEffect(()=>{
    if(localStorage.getItem("login")){
          navigate("/")
    }
   })
    const handleLogin=async()=>{
    console.log("Loggin in:",userData)
    let result= await fetch("http://localhost:3200/login",{
            method:"post",
            body:JSON.stringify(userData),
            headers:{
                "Content-Type":"application/json",
            },
            credentials:"include"
        })
        result=await result.json()
        console.log("Full result:", result)
        console.log("Token:",result.token)
        if(result.success){
            document.cookie="token="+result.token;
            //localStorage.setItem("history", JSON.stringify(result))
          localStorage.setItem("login", userData.email)
          window.dispatchEvent(new Event("localStorage-change"))
          //console.log("Token saved:", result.token)
          navigate("/")
        }
        else{
            alert(result.msg)
        }
   }
    return(
        <div className="container">
            <h1>Login</h1>
            

<label htmlFor="">Email</label>
<input onChange={(event)=>setUserData({...userData,email:event.target.value})}
type="text" placeholder="Enter email" />

<label htmlFor="">Password</label>
<input onChange={(event)=>setUserData({...userData,password:event.target.value})}
type="password" placeholder="Enter password" />




 <button  onClick={handleLogin}  className="submit">Login</button>          
 <Link className="link" to="/signup">Sign Up</Link>
        </div>
    )
}