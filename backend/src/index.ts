import express from "express" ;
import cors from "cors" 
import userRoute from "./routes/user.js";
import featureRouter from "./routes/feature.js";
import dotenv from "dotenv"

dotenv.config()
const app = express() ;

app.use(express.json()) 
app.use(cors()) 
app.use("/user" , userRoute)
app.use("/feature" , featureRouter)

app.listen(3000 , () => {
    console.log("Machine is running")
})


