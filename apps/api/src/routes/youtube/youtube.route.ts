import { Router } from "express";
import { youtubeController } from "../../controllers/youtube/youtube.controller.js";
import { asyncHandler } from "../../middlewares/error.middleware.js";

const router = Router();

// Google & YouTube OAuth URL generation
router.get("/youtube/url", asyncHandler(youtubeController.getAuthUrl));
router.get("/google/url", asyncHandler(youtubeController.getAuthUrl));

// Google & YouTube OAuth callback token exchange
router.post("/youtube/callback", asyncHandler(youtubeController.handleCallback));
router.post("/google/callback", asyncHandler(youtubeController.handleCallback));

// YouTube integration status check
router.get("/youtube/status", asyncHandler(youtubeController.getStatus));

export default router;
