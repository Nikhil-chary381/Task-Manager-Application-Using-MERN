import express from "express";
import { getAllUsers, getAllUsersWithTasks, getAllTasks } from "../controllers/admin.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { admin } from "../middleware/admin.middleware.js";

const router = express.Router();

// All routes require authentication first, then admin check
router.get("/users", protect, admin, getAllUsers);
router.get("/users/tasks", protect, admin, getAllUsersWithTasks);
router.get("/tasks", protect, admin, getAllTasks);

export default router;

