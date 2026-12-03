import express from 'express';
const app=express()
let port =3000
app.get('/',(req,res)=>{
    res.send("<body style=\"background-color:#212121; color:white\"> Hi every body</body>");
})


app.listen(port,()=>{
    console.log("server is up");
    
})