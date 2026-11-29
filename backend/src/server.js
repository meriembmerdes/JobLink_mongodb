import "dotenv/config";import express from "express";import cors from "cors";
import {connectDB} from "./config/db.js";
import jobs from "./routes/jobRoutes.js";import companies from "./routes/companyRoutes.js";
import candidates from "./routes/candidateRoutes.js";import applications from "./routes/applicationRoutes.js";import stats from "./routes/statsRoutes.js";
const app=express();app.use(cors({origin:"http://localhost:5173"}));app.use(express.json());
app.get("/api/health",(_q,s)=>s.json({status:"ok"}));
app.use("/api/jobs",jobs);app.use("/api/companies",companies);app.use("/api/candidates",candidates);app.use("/api/applications",applications);app.use("/api/stats",stats);
app.use((e,_q,s,_n)=>{console.error(e);s.status(e.code===11000?409:500).json({message:e.code===11000?"Valeur déjà existante":e.message})});
const port=process.env.PORT||5000;connectDB().then(()=>app.listen(port,()=>console.log(`API http://localhost:${port}`))).catch(e=>{console.error(e);process.exit(1)});