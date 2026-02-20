import express from "express"
import {prisma} from "../lib/prisma.js"
import { authMiddlewares } from "../middlewares/middleware.js";

const featureRouter = express.Router() ;
featureRouter.use(express.json())


featureRouter.get("/search" , authMiddlewares , async (req , res) => {
    try{
        const { day , filter } = req.query
        // console.log(req.user.userName) // To print the userName - got through token provided by user
        
        const filterString = typeof filter == 'string' ? filter : undefined
        const today = new Date();
        const start = new Date(today);
        start.setHours(0, 0, 0, 0);

        const end = new Date(today);
        end.setHours(23, 59, 59, 999);

        let getTodos = await prisma.todo.findMany({
            where : {
                authorName : req.user.userName ,
                ...(filterString && {
                    title : {contains : filterString}
                }) ,
                ...(day == 'today' && {
                    createdAt : {
                        gte : start ,
                        lte : end 
                    }
                })
            }
        })
        res.status(200).json({
            "message" : getTodos
        })
    } 
    catch(error){
        res.status(500).json({
            "error": "Failed to fetch todos"
        })
    }
    
})

featureRouter.post("/add" , authMiddlewares , async (req , res) => {
    try{
        const {title , description} = req.body 
        if(!title){
            res.json({
                "message" : "Title is required to be filled"
            })
        }
        const todo = await prisma.todo.create({
            data : {
                title : title ,
                description : description || null ,
                mark : false ,
                authorName : req.user.userName
            }
        })
        res.status(201).json({
            "message" : "Your todo has been created successfully" ,
            "todoId" : todo.id
        })
    }
    catch(error){
        res.status(500).json({
            "error" : "The server is not responding"
        })
    }
    
})

featureRouter.patch("/update/:id" , authMiddlewares , async (req , res) => {
    try{
        const idStr = req.params.id;
        if (!idStr || Array.isArray(idStr)) {
            return res.status(400).json({ error: "Invalid or missing id parameter" });
        }
        const id = parseInt(idStr, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "id must be a number" });
        }
        const existing = await prisma.todo.findUnique({
            where : {id}
        })
        const todo = await prisma.todo.update({
            where : {
                id
            } , 
            data : {
                mark : !existing?.mark
                // ...(title && {title}) ,
                // ...(description && {description}) ,
                // ...(mark && {mark})
            }
        })
        res.status(200).json({
            "message" : "Todo has been updated successfully" ,
            "mark" : todo.mark 
        })
    }
    catch(error){
        res.status(500).json({
            "error" : "Server is not responding"
        })
    }
    
})

featureRouter.delete("/remove/:id" , authMiddlewares , async (req , res) => {
    try{
        const idStr = req.params.id;
        if (!idStr || Array.isArray(idStr)) {
            return res.status(400).json({ error: "Invalid or missing id parameter" });
        }

        const id = parseInt(idStr, 10);
        if (isNaN(id)) {
            return res.status(400).json({ error: "id must be a number" });
        }
        const got = await prisma.todo.delete({
            where : {
                id : id ,
                authorName : req.user.userName
            }
        })
        if(!got){
            return res.status(200).json({
                "error" : "Todo with such id does not exists"
            })
        }
        res.status(200).json({
            "message" : "Todo has been deleted permanently"
        })
    } 
    catch(error){
        const message = error instanceof Error ? error.message : String(error) ;
        console.log(message) ;
        res.status(500).json({
            "error" : "Server is not responding"
        })
    }
})

export default featureRouter