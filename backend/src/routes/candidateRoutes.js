import {Router} from "express";import Candidate from "../models/Candidate.js";
const r=Router();
r.get("/",async(_q,s,n)=>{try{s.json(await Candidate.find().limit(500))}catch(e){n(e)}});
r.post("/",async(q,s,n)=>{try{s.status(201).json(await Candidate.create(q.body))}catch(e){n(e)}});
export default r;