import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useEffect, useState } from "react";
import '../style/navbar.css'

function NavBar() {
    const [login, setLogin] = useState(localStorage.getItem("login"))
    const navigate=useNavigate()
    const logout = () => {
        localStorage.removeItem("login")
        setLogin(null)
         setTimeout(()=>{
             navigate("/login")
           },0)
    }
    useEffect(() => {
        const handleStorage = () => {
            setLogin(localStorage.getItem("login"))
          
        }
        window.addEventListener("localStorage-change", handleStorage)
        return () => {
            window.removeEventListener("localStorage-change", handleStorage)
        }
    }, [])
    return (
        <nav className='navbar'>
            <div className='logo'>Task App</div>
            <ul className='nav-links'>
                {
                    login ?
                        <>
                            <li><Link to="/">Task List</Link></li>
                            <li><Link to="/addtask">Add Task</Link></li>
                            <li><Link onClick={logout}>Logout</Link></li>
                        </> : null
                }
            </ul>
        </nav>
    )
}

export default NavBar;  