import jwt from "jsonwebtoken"
import User from '../models/User.js'


export const protectRoute = async (req,res,next) =>{
    try{
        const token = req.cookies.jwt
        if(!token) return res.status(401).json({message:"Unauthorised no token provided "})
        
        const decoded = jwt.verify(token,process.env.JWTSECRET)
        if(!decoded) return res.status(401).json({message:"Unauthorised invalid token "})
        
        const user = await User.findById(decoded.userId).select("-password")
        if(!user) return res.status(404).json({message:"User not found"})
        
        req.user = user
         next() 
    }catch(error){
       console.log("Error in protectiveRoute middleware:",error);
       res.status(500).json({message:"Internal server error"})
       

    }
}