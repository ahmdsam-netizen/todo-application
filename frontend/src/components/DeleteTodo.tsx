import { useState } from "react"

interface Data {
    message : String
}
interface TodoId {
    id : string
    setId : (id : string) => void
    onSuccess : () => void 
}

export default function DeleteTodo({id , setId , onSuccess} : TodoId) {
    const [data , setData] = useState<Data | null>(null)
    return (
        <>
            <input type="text" placeholder="Delete todo" value={id} onChange={
                (e) => setId((e.target as HTMLInputElement).value)
            }/>
            <button onClick={
                () => {
                    const toDelete = async () => {
                        const token = localStorage.getItem('token')
                        const res = await fetch("http://localhost:3000/feature/remove" , {
                            method : "DELETE" , 
                            headers : {
                                ...(token && {"authorization" : "Bearer " + token})
                            }, 
                            body : JSON.stringify({
                                id : parseInt(id)
                            })
                        })
                        setData(await res.json())
                        onSuccess() ;
                        setId("") ;
                    }
                    toDelete() 
                }
            }>Click to Delete</button>
            {data && (
                <div>{data.message}</div>
            )}
        </>
    )
}