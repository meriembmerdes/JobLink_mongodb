import mongoose from "mongoose";
const schema=new mongoose.Schema({
 title:{type:String,required:true,trim:true},description:{type:String,default:""},
 category:{type:String,required:true},location:{type:String,required:true},
 contractType:{type:String,enum:["CDI","CDD","Stage","Freelance","Alternance"],default:"CDI"},
 salary:{type:Number,min:0,default:0},experienceYears:{type:Number,min:0,default:0},
 skills:[String],requirements:[String],
 companyId:{type:mongoose.Schema.Types.ObjectId,ref:"Company",required:true},
 status:{type:String,enum:["active","closed","draft"],default:"active"},
 publishedAt:{type:Date,default:Date.now},expiresAt:Date,
 applicationCount:{type:Number,min:0,default:0}
},{timestamps:true});
schema.index({title:"text",description:"text",skills:"text",location:"text"});
schema.index({category:1,status:1,publishedAt:-1});
export default mongoose.model("Job",schema);