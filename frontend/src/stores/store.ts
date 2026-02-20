import { create } from "zustand";

type userStore = {
    title : string ,
    setTitle : (title : string) => void ,
    description : string , 
    setDescription : (description : string) => void ,
    id : string ,
    setId : (id : string) => void ,
    search : string ,
    setSearch : (search : string) => void 
}

export const userStore = create<userStore>((set) => ({
    title : "" ,
    setTitle : (title) => set({title}) ,
    description : "" ,
    setDescription : (description) => set({description}) ,
    id : "" ,
    setId : (id) => set({id}) ,
    search : "" ,
    setSearch : (search) => set({search})
}))
