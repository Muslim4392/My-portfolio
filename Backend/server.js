import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import projectRoutes from "./Routes/projectRoutes.js";
import skillsRouter from "./Routes/skillsRouter.js";
import nodemailer from "nodemailer";


dotenv.config();
const app=express();

app.use(cors());
app.use(express.json());




// Gmail se bhejne wala setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "muslim439218@gmail.com",
    pass: "tumhara-app-password" // Ye tumhara normal password nahi hai
  }
});



app.get("/",(req,res)=>{
res.json({message:"portfolio backend has started"})

});

app.use("/api/projects",projectRoutes)
app.use("/api/skills",skillsRouter);



mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("Mongodb is connected"))
.catch((err)=>console.log("Error connecting to MongoDB:", err.message))










app.post("/api/contact", async (req, res) => {
  try {
    const { name, phone, msg } = req.body;
    await db.collection("messages").insertOne({ name, phone, msg, date: new Date() });

    // Foran tumko Email bhej do
    await transporter.sendMail({
      from: "muslim@439218@gmail.com",
      to: "muslim@439218@gmail.com",
      subject: `Naya Message - ${name} ne bheja hai`,
      text: `Naam: ${name}\nPhone: ${phone}\nMessage: ${msg}`
    });

    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ success: false });
  }
});




app.listen(4000,()=>console.log("Server is running"));






