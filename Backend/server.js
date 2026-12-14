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
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS , 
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
    console.log("Message aaya:", req.body);
    const { name, phone, email, msg, message } = req.body;

    // Frontend se jo bhi naam aaye, sab ko pakar lo
    const finalMsg = msg || message || "";
    const finalPhone = phone || email || "";

    const db = mongoose.connection.db;
    await db.collection("messages").insertOne({
      name,
      phone: finalPhone,
      msg: finalMsg,
      date: new Date()
    });

await transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER,
  subject: "New Message from - " + name + "-from portfolio ",
  text: "Naam: " + name + " | Phone/Email: " + finalPhone + " | Message: " + finalMsg
});


    res.json({ success: true });
  } catch (e) {
    console.log("CONTACT ERROR:", e);
    res.status(500).json({ success: false, error: e.message });
  }
});



  const PORT= process.env.PORT || 9000;

  app.listen(PORT,()=>console.log("Server is running"));


 export default app;









