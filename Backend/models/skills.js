import mongoose from "mongoose";

const skillSchema= new mongoose.Schema({

    Name:{ type:String, required:true },
    level:{type:Number,required:true},
    category:{type:String,required:true},



},{timestamps:true});

const Skill= mongoose.model("Skill",skillSchema);

export default Skill;

