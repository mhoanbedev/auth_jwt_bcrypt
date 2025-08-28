import { diffieHellman } from "crypto";
import mongoose, { Document, Schema } from "mongoose";


export interface IUser extends Document {
    username : string;
    email : string; 
    password : string;
    refreshToken? : string;
    failedAttempts : number;
    lockUntil : Date | null
} 


const userSchema = new Schema<IUser>(
    {
        username : {
            type : String,
            required : true,
            unique : true,
            trim : true
        },
        email : {
            type : String,
            required : true,
            unique : true,
            lowercase : true
        },
        password : {
            type : String,
            required : true
        },
        refreshToken : {
            type : String,
            default : ""
        },
        failedAttempts : {
            type : Number,
            default : 0
        }, 
        lockUntil : {
            type : Date,
            default : null
        }
        
    }, {
        timestamps : true
    }
)


const User = mongoose.model<IUser>("User", userSchema, "users")

export default User