import { useState } from "react"
import { useNavigate } from "react-router-dom";

export function SignUp(){
    const [userName , setUserName] = useState("") ;
    const [password , setPassword] = useState("") ;
    const navigate = useNavigate() ;
    return (
        <>
            <input type="text" placeholder="Username" value={userName}
            onChange={(e) => setUserName((e.target as HTMLInputElement).value)}/>
            <input type="text" placeholder="Password" value={password}
            onChange={(e) => setPassword((e.target as HTMLInputElement).value)}/>
            <button onClick={() => {
                const createUser = async () => {
                    const info = await fetch("http://localhost:3000/user/signup" , {
                        method : "POST" ,
                        headers : {
                            "Content-Type" : "application/json"
                        } , 
                        body : JSON.stringify({
                            userName : userName ,
                            password : password 
                        })
                    })
                    const res = await info.json() ;
                    if(res.success){
                        localStorage.setItem('token' , res.jwt) 
                    }
                    if(res.success){
                        navigate("/content-page")
                    }
                }
                createUser()
            }}>Signup</button>
            <br />
            <button onClick={() => {
                navigate("/log-in")
            }}>Log In</button>
        </>
    )
}