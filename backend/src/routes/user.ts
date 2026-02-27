import express from "express" 
import jwt from "jsonwebtoken"
import * as z from "zod"
import { genSalt , hash , compare } from "bcrypt-ts";
import { prisma } from "../lib/prisma.js";
import { SECRET_KEY } from "../middlewares/middleware.js";

const userRoute = express.Router() ;

const User = z.object({
    userName : z.string() ,
    password : z.string() 
})

userRoute.use(express.json()) ;

userRoute.post("/signup" , async (req , res) => {
    try{
        const {userName , password} = req.body 

        const inputCheck = User.safeParse({userName : userName , password : password})
        if(!inputCheck.success){
            return res.json({
                "message" : "Input are not as required"
            })
        }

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
        const salt = await genSalt(10) ;
        const result = await hash(password , salt) ;
        await prisma.user.create({
            data : {
                userName : userName ,
                password : result ,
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
        
        const inputCheck = User.safeParse({userName : userName , password : password})
        if(!inputCheck.success){
            return res.json({
                "message" : "Input are not as required"
            })
        }

        const filterUserName = typeof userName == 'string' ? userName : undefined
        const filterPassword = typeof password == 'string' ? password : undefined

        if (!filterUserName || !filterPassword) {
            return res.status(400).json({
                "message": "Invalid userName or password"
            })
        }

        const doesExists = await prisma.user.findFirst({
            where : {
                userName : filterUserName 
            }
        })
        if(!doesExists){
            return res.status(404).json({
                "message" : "User with such information does not exists"
            })
        }

        const isMatch = await compare(filterPassword , doesExists.password) ;
        if (!isMatch) {
            return res.status(401).json({
                "message": "Invalid credentials"
            })
        }

        const code = jwt.sign({ userName: filterUserName } , SECRET_KEY)
        return res.status(200).json({
            "success" : true ,
            "userName" : doesExists.userName ,
            "jwt" : code
        })
    }
    catch(error) {
        res.status(500).json({
            "error" : "Failed to get information"
        })
    }
})

export default userRoute 