import { useState } from "react";
import Inputs from "./Input";
// import DeleteTodo from "./DeleteTodo";
import Searching from "./SearchTodos"

export default function ContentPage() {

  const [title , setTitle] = useState("") ;
  const [description , setDescription] = useState("") 
  const [search , setSearch] = useState("") 
  // const [id , setId] = useState("")
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  // Callback to trigger refresh
  const triggerRefresh = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <>
      <Inputs 
      title={title} setTitle={setTitle} 
      description={description} setDescription={setDescription}
      onSuccess={triggerRefresh}/>
      <br />
      <Searching search={search} setSearch={setSearch} refreshTrigger={refreshTrigger}/>
      <br />
      {/* <DeleteTodo id={id} setId={setId} onSuccess={triggerRefresh}/> */}
    </>
  )
}