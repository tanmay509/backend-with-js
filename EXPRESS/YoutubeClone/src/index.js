import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db/index.js';
import app from './app.js';
let a= 22;
dotenv.config({
    path:"./.env"
});
let port =process.env.port || 8000; 

connectDB()
.then(()=>{
    
    app.listen(port,(req,res)=>{
        console.log("server is up and the port is ", port);
        

        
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
    res.send("<body style=\"background-color:#212121; color:white\"><h1> Hi there welcome to my server</h1></body>");
});



