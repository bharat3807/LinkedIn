import JWT from "jsonwebtoken"
 const genToken=async (userId)=>{
    try {
        let token= await JWT.sign({userId}, process.env.JWT_SECRET,{expiresIn:"365d"})
        return token
    } catch (error) {
        console.log(error);
        
    }
 }
 export default genToken