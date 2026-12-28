import mongoose from "mongoose";
 const userSchema=new mongoose.Schema({
firstName:{
    type:string,
    required:true
},
lastName:{
    type:string,
    required:true
},
userName:{
    type:string,
    required:true,
    unique:true
},
email:{
    type:string,
    required:true,
    unique:true
},
password:{
    type:string,
    required:true
},
profileImage:{
    type:string,
    default:""
},
coverImage:{
    type:string,
     default:""
},
headline:{
    type:string,
     default:""
},
skills:[{type:string}],
education:[{
    college:{type:string},
    degree:{type:string},
    fieldofstring:{type:string}
}],
location:{
    type:string
},
gender:{
    type:string,
    enum:["male","female","other"]
},
expirence:[
    {
        tittle:{type:string},
        company:{type:string},
        description:{type:string},
    }
],
connection:[
    {type:mongoose.Schema.Types.ObjectId,
        ref:User
    }
]




 },{timestamps:true})

 const User=mongoose.model("User",userSchema)
 export default User