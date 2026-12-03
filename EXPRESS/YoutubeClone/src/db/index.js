import mongoose from "mongoose";
import {DB_NAME} from '../constants.js';
import dotenv from 'dotenv';
dotenv.config({
    path:"./.env"
});


const connectDB=async()=>{
    try {
        
        
        const dbConection = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`Db connected at ${dbConection}` );
        
    } catch (error) {
        console.error("Error: ", error);
        throw error;
    };
};
export default connectDB;  