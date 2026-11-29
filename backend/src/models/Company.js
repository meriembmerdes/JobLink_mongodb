import mongoose from "mongoose";
const schema=new mongoose.Schema({
 name:{type:String,required:true},email:{type:String,required:true,unique:true},
 industry:String,city:String,website:String
},{timestamps:true});
export default mongoose.model("Company",schema);