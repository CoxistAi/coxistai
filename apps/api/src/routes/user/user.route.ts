import { Router } from "express";
import { userController } from "../../controllers/user/user.controller.js";
import { asyncHandler } from "../../middlewares/error.middleware.js";

const router = Router();

// Create or get user by email without password
router.post("/", asyncHandler(userController.createUser));

// Get user by id
router.get("/:id", asyncHandler(userController.getUserById));

// Get user by email
router.get("/email/:email", asyncHandler(userController.getUserByEmail));

export default router;
