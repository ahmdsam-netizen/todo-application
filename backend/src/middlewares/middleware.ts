import jwt from "jsonwebtoken" 
import { Request , Response , NextFunction } from "express"
export const SECRET_KEY = process.env.JWT_SECRET as string

declare global{
    namespace Express{
        interface Request {
            user? : any
        }
    }
}

export const authMiddlewares = (req : Request , res : Response , next : NextFunction) => {
    const token = req.headers.authorization 

    if(!token){
        return res.status(404).json({
            "message" : "No token provided" 
        })
    }
    try{
        const toVerify = token.split(" ")[1] ;
        const toVerifyFiltered = typeof toVerify == 'string' ? toVerify : undefined  ;
        if(!toVerifyFiltered){
            return res.status(404).json({
                "message" : "Invalid token"
            })
        }
        const decode = jwt.verify(toVerifyFiltered , SECRET_KEY) ;
        console.log(decode)
        req.user = decode ;
        next() ;
    }
    catch(error){
        res.status(401).json({
            "message" : "Invalid token"
        })
    }

}
