import { Router } from "express";
import { metaController } from "@/controllers/meta/meta.controller";
import { asyncHandler } from "@/middlewares/error.middleware";

const router = Router();

// Meta / Facebook / Instagram OAuth URL generation
router.get("/meta/url", asyncHandler(metaController.getAuthUrl));
router.get("/facebook/url", asyncHandler(metaController.getAuthUrl));
router.get("/instagram/url", asyncHandler(metaController.getAuthUrl));

// Meta OAuth callback token exchange
router.post("/meta/callback", asyncHandler(metaController.handleCallback));

// Status checks
router.get("/meta/status", asyncHandler(metaController.getStatus));
router.get("/facebook/status", asyncHandler(metaController.getStatus));
router.get("/instagram/status", asyncHandler(metaController.getStatus));

export default router;
