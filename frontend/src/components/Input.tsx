import { useState } from "react";

interface Data {
    message : string ,
    todoId : number
}
interface InputsProps {
    title: string;
    setTitle: (value: string) => void;
    description: string;
    setDescription: (value: string) => void;
    onSuccess : () => void
}
export default function Inputs({title , setTitle , description , setDescription , onSuccess} : InputsProps){

    const [data , setData] = useState<Data | null>(null)

    return (
    <>
        <input type="text" placeholder="Title" 
                value={title} onChange={(e) => setTitle((e.target as HTMLInputElement).value)}/>
        <br />
        <input type="text" placeholder="Description" 
                value={description} onInput={(e) => setDescription((e.target as HTMLInputElement).value)}/>
        <br />
        <button onClick={
            () => {
                const toCreate = async () => {
                    const token = localStorage.getItem('token') 
                    const res = await fetch("http://localhost:3000/feature/add", {
                        method : "POST" , 
                        headers: {
                            "Content-Type": "application/json",
                            "authorization" : "Bearer " + token
                        },
                        body : JSON.stringify({
                            title : title ,
                            description : description
                        })
                    })
                    setData(await res.json()) ;
                    onSuccess() ;
                    setTitle("") ;
                    setDescription("") ;
                }
                toCreate() 
            }
        }>Add Todo</button>
        {data && (
            <div>
                <div>{data.message}</div>
                <div>{data.todoId} is the last todo_id that is created</div>
            </div>
        )} 
    </>
  )
}