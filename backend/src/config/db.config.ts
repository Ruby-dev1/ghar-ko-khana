import mongoose from "mongoose";

export const connnectDatabase = async(DB_URI:string)=>{
   mongoose.connect(DB_URI)
   .then(()=>{
    console.log("Database is connected successfully");
   })
   .catch((error)=>{
    console.log("----Database connection error------");
    console.log(error);
   })
};