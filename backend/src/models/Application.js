import mongoose from "mongoose";
const schema=new mongoose.Schema({
 jobId:{type:mongoose.Schema.Types.ObjectId,ref:"Job",required:true},
 candidateId:{type:mongoose.Schema.Types.ObjectId,ref:"Candidate",required:true},
 applicationDate:{type:Date,default:Date.now},
 status:{type:String,enum:["pending","reviewed","accepted","rejected"],default:"pending"},
 coverLetter:String,expectedSalary:{type:Number,min:0,default:0}
},{timestamps:true});
schema.index({jobId:1,candidateId:1},{unique:true});
export default mongoose.model("Application",schema);