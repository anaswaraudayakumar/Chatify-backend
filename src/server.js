import express from "express"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"


const app = express();
//.env port 
const PORT = process.env.PORT || 3000
//api services for login logout and signup procedure
app.use("/api/auth",authRoutes);
//api for msg
app.use("/api/messages",messageRoutes);


app.listen(PORT,()=>{
    console.log('Server started & waiting for the client request');
})