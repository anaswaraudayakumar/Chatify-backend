import jwt from "jsonwebtoken"

export const generateToken = (userId , res) =>{
    const token = jwt.sign({userId},process.env.JWTSECRET,{
        expiresIn:'7d'
    });
    res.cookie("jwt",token,{
        maxAge: 7*24*60*60*1000,//time in millie second
        httpOnly:true,//prevent xss attacks :cross-sitee scripting
        samesite:"strict",//CSRF attacks
        secure:process.env.NODE_ENV ==="devolopment"?false:true
    })
    return token
}