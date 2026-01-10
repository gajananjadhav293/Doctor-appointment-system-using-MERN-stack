import express from 'express'
import mongoose from 'mongoose';
import dotenv from 'dotenv'
const app=express();
dotenv.config()
const port=process.env.PORT


const connectDB=async()=>{
   const conn= await mongoose.connect(process.env.MONGO_URI);

    if (conn){
    console.log("mangodb connect sucessfully")
}
}


app.get('/',(req,res)=>{
    res.send("well come to dr app")
})

app.listen(port,()=>{
    console.log(`server is running port${port}`)
    connectDB()
});



