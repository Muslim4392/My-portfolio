import Skill from "../models/skills.js";


export const createSkill= async (req,res)=>{

    try {

        const newSkill=await  Skill.create(req.body);
        res.status(201).json(newSkill);
        
    } catch (error) {
        res.status(400).json({message:error.message} )
        
    }

}

export const getSkills=async (req,res)=>{

try {

    const Skills= await Skill.find();
    res.status(200).json(Skills)

} catch (error) {
    res.status(500).json({message:error.message});
}

}


export const deleteSkill=async (req,res)=>{
try {
    
    const deleteSkill=await Skill.findByIdAndDelete(req.params.id);
    res.status(200).json({message:"Delete Skill"})
    
} catch (error) {
    res.status(500).json({message:error.message})
}



}