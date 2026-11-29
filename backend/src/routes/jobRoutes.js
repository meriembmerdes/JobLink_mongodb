import {Router} from "express";
import mongoose from "mongoose";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
const router=Router();
router.get("/",async(req,res,next)=>{
 try{
  const {q,category,status,location,page=1,limit=12}=req.query,filter={};
  if(category&&category!=="all")filter.category=category;
  if(status&&status!=="all")filter.status=status;
  if(location)filter.location={$regex:location,$options:"i"};
  if(q)filter.$text={$search:q};
  const p=Math.max(1,Number(page)),l=Math.min(100,Math.max(1,Number(limit)));
  const [items,total]=await Promise.all([
   Job.find(filter).populate("companyId","name industry").sort({publishedAt:-1}).skip((p-1)*l).limit(l).lean(),
   Job.countDocuments(filter)
  ]);
  res.json({items,total,page:p,pages:Math.ceil(total/l)});
 }catch(e){next(e)}
});
router.get("/meta/categories",async(_req,res,next)=>{try{res.json(await Job.distinct("category"))}catch(e){next(e)}});
router.get("/:id",async(req,res,next)=>{
 try{if(!mongoose.isValidObjectId(req.params.id))return res.status(400).json({message:"ID invalide"});
 const item=await Job.findById(req.params.id).populate("companyId");
 if(!item)return res.status(404).json({message:"Offre introuvable"});res.json(item)
 }catch(e){next(e)}
});
router.post("/",async(req,res,next)=>{
 try{const b=req.body;if(!b.title||!b.category||!b.location||!b.companyId)return res.status(400).json({message:"Titre, catégorie, localisation et entreprise obligatoires"});
 res.status(201).json(await Job.create(b))}catch(e){next(e)}
});
router.put("/:id",async(req,res,next)=>{
 try{const item=await Job.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});
 if(!item)return res.status(404).json({message:"Offre introuvable"});res.json(item)}catch(e){next(e)}
});
router.delete("/:id",async(req,res,next)=>{
 try{const item=await Job.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:"Offre introuvable"});
 await Application.deleteMany({jobId:item._id});res.json({message:"Offre et candidatures supprimées"})}catch(e){next(e)}
});
export default router;