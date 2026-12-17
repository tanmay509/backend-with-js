import mongoose, { Schema } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
const userSchema = new Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        
    },
    fullname:{
        type:String,
        required:true,
        trim:true,
        index:true
    },
    avatar:{
        type:String,// cloudnary service
        required:true,
    },
    coverImage:{
        type:String,// cloudnary service
    },
    watchHistory:{
        type:Schema.Types.ObjectId,
        ref:"video"
    },
    password:{
        type:String,
        required:[true, "Password is missing"]
    },
    refToken:{
        type:String
    }
},{timestamps:true});
userSchema.pre("save", async function (next){
    if (this.isModified("password")){
        this.password= await bcrypt.hash(this.password,10);
        next();
    }else return next();
} )

userSchema.methods.isPasswordCorrect=async function(password){
    return await bcrypt.compare(password,this.password);
}

userSchema.methods.genarateAccessTokens=async function (){
    return await jwt.sign({
        _id:this._id,
        username:this.username,
        fullname:this.fullname
    },
process.env.ACCESS_TOKEN_SECRET,
{
    expiresIn:process.env.ACCESS_TOKEN_EXPIRES_IN 
}
)
}
userSchema.methods.genarateRefreshTokens=async function (){
    return await jwt.sign({
        _id:this._id,
        
    },
process.env.REFRESH_TOKEN_SECRET,
{
    expiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN 
}
)
}

export const User =mongoose.model("User", userSchema)