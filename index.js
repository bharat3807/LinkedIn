import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
dotenv.config()
const app = express()
let port=process.env.PORT || 8000
app.get("/",(req,res)=>{
    res.send("hell0")
})
app.listen(port, ()=>{
connectDb()
    console.log(`server is started at {port}`);
    
})