import {Router} from "express";import Job from "../models/Job.js";import Application from "../models/Application.js";
const r=Router();
r.get("/jobs-by-category",async(_q,s,n)=>{try{s.json(await Job.aggregate([
 {$group:{_id:"$category",jobs:{$sum:1},averageSalary:{$avg:"$salary"}}},
 {$sort:{jobs:-1}},{$project:{_id:0,category:"$_id",jobs:1,averageSalary:{$round:["$averageSalary",2]}}}
]))}catch(e){n(e)}});
r.get("/applications-by-month",async(_q,s,n)=>{try{s.json(await Application.aggregate([
 {$group:{_id:{year:{$year:"$applicationDate"},month:{$month:"$applicationDate"}},total:{$sum:1}}},
 {$sort:{"_id.year":1,"_id.month":1}},
 {$project:{_id:0,year:"$_id.year",month:"$_id.month",total:1}}
]))}catch(e){n(e)}});
r.get("/top-companies",async(_q,s,n)=>{try{s.json(await Job.aggregate([
 {$group:{_id:"$companyId",offers:{$sum:1},averageSalary:{$avg:"$salary"}}},
 {$sort:{offers:-1}},{$limit:10},
 {$lookup:{from:"companies",localField:"_id",foreignField:"_id",as:"company"}},
 {$unwind:"$company"},
 {$project:{_id:0,company:"$company.name",industry:"$company.industry",offers:1,averageSalary:{$round:["$averageSalary",2]}}}
]))}catch(e){n(e)}});
export default r;