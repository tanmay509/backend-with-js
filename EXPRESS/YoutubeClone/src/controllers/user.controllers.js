import asyncHandler from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import {User} from "../models/user.model.js";
import {uploadToCloudnaru} from "../utils/couldinary.js";
import { ApiResponse } from "../utils/ApiResponce.js";

const registerUser = asyncHandler(async (req , res)=>{
    const {email,username,fullname,password,avatar,coverImage}=req.body;
    console.log("email : ",email);
    if(email.trim()===""){
        throw new ApiError(404,"Email is required");
    }else if(username.trim()===""){
        throw new ApiError(404,"username is required");
    }else if(password.trim()===""){
        throw new ApiError(404,"password is required");
    }
    const existedUser=User.findOne(
        {
            $or: [{email},{username}]
        }
    );
    if(existedUser){
        throw new ApiError(404, "user already exists");
        }
    const avatarLocalpath= req.files?.avatar[0]?.path;
    console.log(req.files?.avatar);
    const coverImageLocalPath = req.files?.coverImage[0]?.path;
    console.log(req.files?.coverImage);
    if(!avatarLocalpath){
        throw new ApiError(404,"Avatar image is required");
    }
    const avatarResponce = await uploadToCloudnaru(avatarLocalpath);
    const coverImageResponce = await uploadToCloudnaru(coverImageLocalPath);

    const user = await User.create({
        username:username.toLowerCase(),
        fullname,
        email,
        avatar:avatarResponce.url,
        coverImage:coverImageResponce?.url || ""
    })
    const createdUser = await User.findById(user._id).select(
        "-password -refToken"
    );
    if(!createdUser){
        throw new ApiError(500, "somthing went wrong"); 
    }
    
    
    
    return res.status(201).json(
        new ApiResponse(200,createdUser,"All went well")
    );
})


export {registerUser}