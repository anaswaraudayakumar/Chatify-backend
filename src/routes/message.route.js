import express from "express"
import { getAllContacts, getChatPartners, getMessageByUderId, sendMessage } from "../controllers/message.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import { arcjectProtection } from "../middleware/arcjet.middleware.js";

const router = express.Router();

///first rateliniting and then protect  route
router.use(arcjectProtection,protectRoute)
router.get("/contacts",getAllContacts)
router.get("/Chats",getChatPartners)
router.get("/:id",getMessageByUderId)
router.post("/send/:id",sendMessage);


export default router;