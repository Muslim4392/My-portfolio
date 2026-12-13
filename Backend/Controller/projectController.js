import Project from "../models/project.js";

//naya project banana
export const createProject=async(req,res)=>{
    try {

    const newProject= await Project.create(req.body);
    res.status(201).json(newProject);

 
    } catch (error) {
        res.status(400).json({message:error.message})
    }
}

//sare project ko nikalna


export const getProjects= async(req,res)=>{
try {

const Projects=await Project.find();
res.status(200).json(Projects);

    
} catch (error) {
    res.status(500).json({message:error.messege})
}

}

//delete project

export const deleteProject= async(req,res)=>{
try {

    const deletepro= await Project.findByIdAndDelete(req.params.id);
    res.status(200).json({message:"Project is deleted"})


} catch (error) {
    res.status(500).json({messege:error.message})
}

}


//