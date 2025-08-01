import express from "express";
import { isLoggedIn } from "../middlewares/isLoggedIn.js";
import { getAdmin, loginAdmin, registerAdmin } from "../controllers/adminController.js";

const router = express.Router();

// Login Admin
router.post("/login", loginAdmin);

// Sign up Admin
router.post("/register", registerAdmin);

// Get admin data
router.get("/getAdmin", isLoggedIn , getAdmin);

export default router;
