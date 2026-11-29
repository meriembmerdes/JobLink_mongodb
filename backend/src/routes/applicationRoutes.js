import {Router} from "express";import Application from "../models/Application.js";import Job from "../models/Job.js";
const r=Router();
r.get("/",async(q,s,n)=>{try{const f={};if(q.query.jobId)f.jobId=q.query.jobId;s.json(await Application.find(f).populate("jobId","title").populate("candidateId","fullName email").sort({applicationDate:-1}).limit(500))}catch(e){n(e)}});
r.post("/",async(q,s,n)=>{try{const a=await Application.create(q.body);await Job.findByIdAndUpdate(q.body.jobId,{$inc:{applicationCount:1}});s.status(201).json(a)}catch(e){n(e)}});
r.patch("/:id/status",async(q,s,n)=>{try{const a=await Application.findByIdAndUpdate(q.params.id,{status:q.body.status},{new:true,runValidators:true});if(!a)return s.status(404).json({message:"Candidature introuvable"});s.json(a)}catch(e){n(e)}});
export default r;