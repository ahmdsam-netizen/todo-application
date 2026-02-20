import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function SignIn(){
    const [userName ,  setUserName] = useState("") ;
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
                    const info = await fetch("http://localhost:3000/user/login" , {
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
                        localStorage.setItem('userName' , res.userName) 
                        localStorage.setItem('token' , res.jwt) 
                        console.log(localStorage.getItem('userName')) 
                        console.log(localStorage.getItem('token')) 
                    }
                    if(res.jwt){
                        navigate("/content-page")
                    }
                }
                createUser() 
            }}>Log In</button>
            <br />
            <button onClick={() => {
                navigate("/")
            }}>Sign Up</button>
        </>
    )
}