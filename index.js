import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
dotenv.config()
const app = express()
let port=process.env.PORT || 8000
app.use("/api/auth",authRouter)
app.listen(port, ()=>{
connectDb()
    console.log(`server is started at {port}`);
    
})