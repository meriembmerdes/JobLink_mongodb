import mongoose from "mongoose";
const schema=new mongoose.Schema({
 fullName:{type:String,required:true},email:{type:String,required:true,unique:true},
 city:String,experienceYears:{type:Number,min:0,default:0},skills:[String]
},{timestamps:true});
export default mongoose.model("Candidate",schema);