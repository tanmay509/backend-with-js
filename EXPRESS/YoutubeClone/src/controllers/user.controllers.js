import asyncHandler from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import {User} from "../models/user.model.js";
import {uploadToCloudnaru} from "../utils/couldinary.js";
import { ApiResponse } from "../utils/ApiResponce.js";

const registerUser = asyncHandler(async (req , res)=>{
    
    const {email, username, fullname, fullName, password} = req.body;
    const name = (fullName || fullname || "").trim();
    console.log("email : ", email);
    if(!email?.trim()){
        throw new ApiError(400, "Email is required");
    }else if(!username?.trim()){
        throw new ApiError(400, "username is required");
    }else if(!name){
        throw new ApiError(400, "fullname is required");
    }else if(!password?.trim()){
        throw new ApiError(400, "password is required");
    }
    const existedUser=await User.findOne(
        {
            $or: [{email},{username}]
        }
    );
    if(existedUser){
        throw new ApiError(404, "user already exists");
        }
    
    
    const avatarLocalpath = req.files?.avatar?.[0]?.path;

    console.log(req.files?.avatar);
    const coverImageLocalPath = req.files?.coverImage?.[0]?.path;
    console.log(req.files?.coverImage);
    if(!avatarLocalpath){
        throw new ApiError(404,"Avatar image is required");
    }
    const avatarResponce = await uploadToCloudnaru(avatarLocalpath);
    const coverImageResponce = await uploadToCloudnaru(coverImageLocalPath);
    if (!avatarResponce?.url) {
        throw new ApiError(500, "Avatar upload failed");
    }
    console.log("username= ", username, email, name, avatarResponce.url, coverImageResponce?.url);

    const user = await User.create({
        username: username.toLowerCase(),
        fullName: name,
        email,
        password,
        avatar: avatarResponce.url,
        coverImage: coverImageResponce?.url || ""
    })
    console.log("23545dsfds");
    
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    );
    console.log("Created user is ",createdUser);
    
    if(!createdUser){
        throw new ApiError(500, "somthing went wrong"); 
    }
    
    
    
    return res.status(201).json(
        new ApiResponse(200,createdUser,"All went well")
    );
})


export {registerUser}