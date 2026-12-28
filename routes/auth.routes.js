import express from "express"
import { signup } from "../controllers/auth.controller.js"
let authRouter= express.Router()

authRouter.post("/signup", signup)
export default authRouter