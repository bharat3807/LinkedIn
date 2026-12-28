import User from "../model/user.model.js"
import bcrypt from "bcryptjs"
export const signup=async (req,res)=>{
    try {
        let {firstName,lastName,userName,email,password}=req.body
        let existEmail =await User.findOne({email})
        if (existEmail){
            return 
                res.status(400).json({message:"E-mail already exist 🤖"})
            
        }
         let existUserName=  await User.findOne({userName})
        if (existUserName){
            return 
                res.status(400).json({message:"Username already exist 🤖"})
            
        }
        let hassedPassword= await bcrypt.hash(password,10)
        const user= User.create({
firstName,
lastName,
userName,
email,
password:hassedPassword
        })
     return   res.status(201).json(user)
    } catch (error) {
  return res.status(500).json({message:"Internal error"})
        
    }
}