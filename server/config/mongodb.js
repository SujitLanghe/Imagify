import mongoose from "mongoose";

const connectDB= async()=>{
    mongoose.connection.on('connected',()=>{
        console.log("Database connected")
    })
    
    // Check if the URI already ends with a slash to avoid double slashes causing "Invalid namespace" errors
    const uri = process.env.MONGODB_URI.endsWith('/') 
                ? `${process.env.MONGODB_URI}imagify` 
                : `${process.env.MONGODB_URI}/imagify`;
                
    await mongoose.connect(uri)
}

export default connectDB