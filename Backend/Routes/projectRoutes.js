import express from "express";

import { createProject,getProjects,deleteProject } from "../Controller/projectController.js";


const router=express.Router();

//project banae ka routes

router.post("/",createProject);

router.get("/",getProjects);

router.delete("/:id",deleteProject);

export default router;