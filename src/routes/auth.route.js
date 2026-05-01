import express from "express";
import { signup, login, logout, updateProfile } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { arcjectProtection } from "../middleware/arcjet.middleware.js";

const router = express.Router();

// Test Arcjet
router.use(arcjectProtection)
// Public routes
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

// Protected routes
router.put("/update-profile", protectRoute, updateProfile);

router.get("/check", protectRoute, (req,res)=>{
    res.status(200).json(req.user);
});

export default router;