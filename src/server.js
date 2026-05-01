import express from "express"
import dotenv from "dotenv"
dotenv.config();
import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"
import { connectDB } from "./config/db.js";
import cookieParser from "cookie-parser"

const app = express();
//.env port 
const PORT = process.env.PORT || 5000
// parse json to js content
app.use(express.json());
//parse cookies 
app.use(cookieParser())

//api services for login logout and signup procedure
app.use("/api/auth",authRoutes);
//api for msg
app.use("/api/messages",messageRoutes);


app.listen(PORT,()=>{
    console.log('Server started & waiting for the client request');
   connectDB();
})