import { useState , useEffect } from "react"

interface Todo {
  id: number
  title: string
  description?: string
  mark: boolean
  createdAt : Date
}

interface searchById {
    search : string ,
    setSearch : (search : string) => void
    refreshTrigger : number
}

export default function Searching({search , setSearch , refreshTrigger} : searchById){
    const [todos , setTodos] = useState<Todo[]>([])

    useEffect(() => {
        const delaySearch = setTimeout( () => {
            const fetchTodos = async () => {
                const token = localStorage.getItem('token')
                const res = await fetch("http://localhost:3000/feature/search?filter=" + search , {
                    method : "GET" , 
                    headers : {
                        ...(token && {"authorization" : "Bearer " + token})
                    }
                })
                const data = await res.json()
                setTodos(data.message)
            }
            fetchTodos() 
        }, 100) ;
        return () => {clearTimeout(delaySearch)}
    }, [search , refreshTrigger])

    // Button to Mark as 'Done' or Remove 'Done'

    const changingMark = async (id : number)=>{
        const token = localStorage.getItem('token')
        await fetch("http://localhost:3000/feature/update/" + id , {
            method : "PATCH" ,
            headers : {
                ...(token && {authorization : "Bearer " + token})
            }
        })
        setTodos(prev => prev.map((todo) => 
            todo.id == id ? {...todo , mark : !todo.mark} : todo
        ))
    }

    // Button to Delete specific Todo
    
    const removeTodo = async (id : number) => {
        const token = localStorage.getItem('token') 
        await fetch("http://localhost:3000/feature/remove/" + id , {
            method : "DELETE" ,
            headers : {
                ...(token && {authorization : "Bearer " + token})
            }
        })
        setTodos(prev => prev.filter(todo => todo.id !== id))
    }

    // Button to filter todo for specifically today

    const filterTodo = async () => {
        const token = localStorage.getItem('token')
        const res = await fetch("http://localhost:3000/feature/search?day=today" , {
            method : "GET" ,
            headers : {
                ...(token && {authorization : "Bearer " + token})
            }
        })
        const data = await res.json() as { message : Todo[]}
        console.log("Todays todos are fetching")
        setTodos(data.message)
    }

    return (
    <>
        <button onClick={filterTodo}>Today's Todo</button>
        <input type="text" placeholder="Filter todos" value={search} 
        onChange={
            (e) =>  setSearch((e.target as HTMLInputElement).value)
        }/>
        {(todos ?? []).map((todo) => {
            return (<div key={todo.id}>
                <div>{todo.title}</div>
                <div>{todo.description}</div>
                <div>createdAt : {todo.createdAt ? new Date(todo.createdAt).toLocaleString() : ""}</div>
                <button 
                    onClick={ () => changingMark(todo.id) }
                >
                    {todo.mark ? "Done" : "Mark as Done"}</button>
                <button onClick={() => removeTodo(todo.id)}
                >
                    Delete Todo
                </button>
            </div>)
        })}
    </>
    )
}