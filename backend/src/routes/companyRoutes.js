import {Router} from "express";import Company from "../models/Company.js";
const r=Router();
r.get("/",async(_q,s,n)=>{try{s.json(await Company.find().sort({name:1}))}catch(e){n(e)}});
r.post("/",async(q,s,n)=>{try{s.status(201).json(await Company.create(q.body))}catch(e){n(e)}});
export default r;