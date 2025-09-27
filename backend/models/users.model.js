import mongoose, { Schema } from "mongoose";

export const usersSchema=new Schema({
  name:  {type:String,
        required:true
    },
   email: {
        type:String,
        required:true,
        unique:true,

    },
    role:{
 type: String,
    enum: ["student", "admin"], 
    default: "student", 
    required: true,
    },
  password:  {
        type:String,
        required:true,
    }
}
)
const Users=mongoose.model("Users" ,usersSchema)
export default Users