import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db/index.js';

dotenv.config({
    path:"./.env"
});
let port =process.env.port || 8000; 
const app=express()
connectDB()
.then(()=>{
    app.listen(port,()=>{
        console.log("server is up");
        
    })
})
.catch((err)=>{
    console.log("Mongo connection error");
    
})

/*import mongoose from 'mongoose';
;(async ()=>{
    try{
        await mongoose.connect(`${process.env.MONGODB_URI}`)

    }catch(error){
        console.error("Error ", error);
        throw error; 
    }
console.log("Db connected");

})()*/

app.get('/',(req,res)=>{
    res.send("<body style=\"background-color:#212121; color:white\"> Hi every body</body>");
})


