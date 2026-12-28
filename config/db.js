import mongoose from "mongoose";
 const connectDb= async ()=>{
    try {
        mongoose.connect(process.env.MONGOURL)
        console.log("Db connected");
        
    } catch (error) {
       
        console.log("Db error");
        
    }
}
export default connectDb