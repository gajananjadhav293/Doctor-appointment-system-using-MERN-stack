import express from 'express'

import dotenv from 'dotenv'
const app=express();
dotenv.config()
const port=process.env.PORT
import connectDB from './db.js';
import User from './Model/Loging.js';
app.use(express.json());   

app.get('/',(req,res)=>{
    res.send("well come to dr app")
})

app.post("/signup", async(req,res)=>{
  const{ name ,email,mobile,password}=req.body

  const newuser= new User({
    name,
    email,
    mobile,
    password
  })

  try{
   const Saveduser= await  newuser.save();
   return res.json({
    success:true,
    "msg":"conneted successfully",
    data:Saveduser
   })
  }catch(error){
     return res.json({
        success:false,
        "msg":`user res failed ${error.message}`
     })
  }

})



app.listen(port,()=>{
    console.log(`server is running port${port}`)
    connectDB()
});



