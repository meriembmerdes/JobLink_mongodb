import "dotenv/config";import mongoose from "mongoose";
import Company from "../src/models/Company.js";import Candidate from "../src/models/Candidate.js";import Category from "../src/models/Category.js";import Job from "../src/models/Job.js";import Application from "../src/models/Application.js";
const pick=a=>a[Math.floor(Math.random()*a.length)];
const categories=["Informatique","Marketing","Finance","Santé","Education","Design","Commerce","Industrie"];
const cities=["Tunis","Sousse","Sfax","Monastir","Nabeul","Tataouine","Bizerte"];
const skills=["JavaScript","React","Node.js","MongoDB","Python","SQL","Communication","Gestion de projet","UI/UX"];
async function main(){
 await mongoose.connect(process.env.MONGODB_URI||"mongodb://127.0.0.1:27017/joblink");
 await Promise.all([Job.deleteMany({}),Application.deleteMany({}),Company.deleteMany({}),Candidate.deleteMany({}),Category.deleteMany({})]);
 const companies=await Company.insertMany(Array.from({length:30},(_,i)=>({name:`Entreprise ${i+1}`,email:`contact${i+1}@company.test`,industry:pick(categories),city:pick(cities)})));
 const candidates=await Candidate.insertMany(Array.from({length:100},(_,i)=>({fullName:`Candidat ${i+1}`,email:`candidate${i+1}@joblink.test`,city:pick(cities),experienceYears:i%12,skills:[pick(skills),pick(skills)]})));
 await Category.insertMany(categories.map(name=>({name,description:`Offres du domaine ${name}`})));
 const titles=["Développeur Full Stack","Technicien Support","Data Analyst","Community Manager","Designer UI/UX","Comptable","Chef de projet","Ingénieur réseau"];
 for(let offset=0;offset<10000;offset+=1000){
  const docs=Array.from({length:Math.min(1000,10000-offset)},(_,j)=>{const i=offset+j;const d=new Date(Date.now()-(i%540)*86400000);
   return {title:`${pick(titles)} #${i+1}`,description:`Nous recherchons un profil motivé dans le domaine ${pick(categories)}. Rejoignez notre équipe.`,category:pick(categories),location:pick(cities),contractType:pick(["CDI","CDD","Stage","Freelance","Alternance"]),salary:[700,900,1200,1500,1800,2200][i%6],experienceYears:i%8,skills:[pick(skills),pick(skills),pick(skills)],requirements:["Esprit d'équipe","Autonomie","Bonne communication"],companyId:companies[i%companies.length]._id,status:i%9===0?"closed":"active",publishedAt:d,applicationCount:i%30};
  });
  await Job.insertMany(docs);console.log(`Offres créées : ${Math.min(offset+docs.length,10000)}/10000`);
 }
 const jobDocs=await Job.find().select("_id").limit(250).lean();
 await Application.insertMany(Array.from({length:200},(_,i)=>({jobId:jobDocs[i%jobDocs.length]._id,candidateId:candidates[i%candidates.length]._id,applicationDate:new Date(Date.now()-(i%365)*86400000),status:["pending","reviewed","accepted","rejected"][i%4],expectedSalary:1000+(i%8)*150})));
 console.log("Seed terminé : 10 000 offres et données associées.");await mongoose.disconnect();
}
main().catch(async e=>{console.error(e);await mongoose.disconnect();process.exit(1)});