import type { Request, Response } from "express";
import { youtubeService } from "../../services/youtube/youtube.service.js";
import { ApiResponse } from "@repo/shared/utils/apiResponse.util.js";
import { ApiError } from "@repo/shared/utils/apiError.util.js";

export class YouTubeController {
  /**
   * GET /api/v1/auth/youtube/url
   * Returns Google OAuth authorization URL.
   */
  getAuthUrl = async (req: Request, res: Response) => {
    const redirectUri = req.query.redirectUri as string | undefined;
    const state = req.query.state as string | undefined;

    const data = youtubeService.getGoogleAuthUrl(redirectUri, state);
    return res
      .status(200)
      .json(new ApiResponse(200, data, "Google OAuth URL generated successfully"));
  };

  /**
   * POST /api/v1/auth/youtube/callback
   * Exchanges code for tokens and persists YouTube integration.
   */
  handleCallback = async (req: Request, res: Response) => {
    const { code, redirectUri, userId } = req.body;

    if (!code || typeof code !== "string") {
      throw new ApiError(400, "Authorization code is required");
    }

    const data = await youtubeService.exchangeCodeAndSaveIntegration({
      code,
      redirectUri,
      userId,
    });

    return res
      .status(200)
      .json(new ApiResponse(200, data, "YouTube connected successfully"));
  };

  /**
   * GET /api/v1/auth/youtube/status
   * Checks current connection status for YouTube integration.
   */
  getStatus = async (req: Request, res: Response) => {
    const userId = req.query.userId as string | undefined;
    const data = await youtubeService.getStatus(userId);

    return res
      .status(200)
      .json(new ApiResponse(200, data, "YouTube status fetched successfully"));
  };
}

export const youtubeController = new YouTubeController();
