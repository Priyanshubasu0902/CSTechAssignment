import express from "express";
import { isLoggedIn } from "../middlewares/isLoggedIn.js";
import { addAgent, getAgent } from "../controllers/agentController.js";

const router = express.Router();

// Add Agent
router.post("/add",isLoggedIn, addAgent);

// Get Agent data
router.get("/getAgent", isLoggedIn, getAgent);

export default router;
