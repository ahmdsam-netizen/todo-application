import express from "express" 
import jwt from "jsonwebtoken"
import { prisma } from "../lib/prisma.js";
import { SECRET_KEY } from "../middlewares/middleware.js";

const userRoute = express.Router() ;

userRoute.use(express.json()) ;

userRoute.post("/signup" , async (req , res) => {
    try{
        const {userName , password} = req.body 
        const doesExists = await prisma.user.findFirst({
            where : {
                userName : userName
            }
        })
        if(doesExists){
            return res.status(409).json({
                "message" : "User exist with similar information"
            })
        }
        await prisma.user.create({
            data : {
                userName : userName ,
                password : password ,
            }
        })
        const code = jwt.sign({ userName: userName } , SECRET_KEY)
        return res.status(201).json({
            "success" : true ,
            "userName" : userName ,
            "jwt" : code
        })
    }
    catch(error){
        const msg = error instanceof Error ? error.message : String(error)
        console.log(msg)
        res.status(500).json({
            "error" : "Failed to create account . Try again"
        })
    }
    
})

userRoute.post("/login" , async (req , res) => {
    try{
        const {userName , password} = req.body 
        const filterUserName = typeof userName == 'string' ? userName : undefined
        const filterPassword = typeof password == 'string' ? password : undefined
        if (!filterUserName || !filterPassword) {
            return res.status(400).json({
                "message": "Invalid userName or password"
            })
        }
        const doesExists = await prisma.user.findFirst({
            where : {
                userName : filterUserName ,
                password : filterPassword
            }
        })
        if(doesExists){
            const code = jwt.sign({ userName: filterUserName } , SECRET_KEY)
            return res.status(200).json({
                "success" : true ,
                "userName" : doesExists.userName ,
                "jwt" : code
            })
        }
        
        return res.json(404).json({
            "message" : "User with such information does not exists"
        })
    }
    catch(error) {
        res.status(500).json({
            "error" : "Failed to get information"
        })
    }
})



export default userRoute 