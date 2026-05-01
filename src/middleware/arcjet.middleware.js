import aj from "../config/arcjet.js"
import { isSpoofedBot } from "@arcjet/inspect";

export const arcjectProtection = async (req, res, next) => {
    try {
        const decision = await aj.protect(req)
        if (decision.isDenied()) {
            if (decision.reason.isRateLimit()) {
                return res.status(429).json({ message: "Rate Limit Exceeded. Please try again later" })

            } else if (decision.reason.isBot()) {
                return res.status(403).json({ message: "Bot access denied" })

            } else {
                return res.status(403).json({
        message: "Access denied by security policy"
    });
            }
        }

        //check for spoofed bot 
        if (decision.results.some(isSpoofedBot)){
            return res.status(403).json({
                error: "spoofed bot detected ",
                message: "Malicious bot actievily detected. "

            })
        }
     next()


    } catch (error) {
        console.log("Arcjet Protection Error:", error);
        next();

    }
}