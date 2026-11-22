import type { Request, Response } from "express";
import { metaService } from "@/services/meta/meta.service";
import { ApiResponse } from "@repo/shared/utils/apiResponse.util";
import { ApiError } from "@repo/shared/utils/apiError.util";
import type { MetaServiceType } from "@repo/shared/types/meta.type";

export class MetaController {
  /**
   * GET /api/v1/auth/meta/url or /api/v1/auth/facebook/url or /api/v1/auth/instagram/url
   * Generates Meta OAuth authorization URL.
   */
  getAuthUrl = async (req: Request, res: Response) => {
    const redirectUri = req.query.redirectUri as string | undefined;
    const state = req.query.state as string | undefined;
    let service = req.query.service as string | undefined;
    const userId = req.query.userId as string | undefined;

    // Infer service from route path if not passed as query param
    if (!service) {
      if (req.path.includes("instagram")) service = "instagram";
      else if (req.path.includes("facebook")) service = "facebook";
    }

    const data = metaService.getMetaAuthUrl({
      redirectUri,
      state,
      service,
      userId,
    });

    return res
      .status(200)
      .json(new ApiResponse(200, data, "Meta OAuth URL generated successfully"));
  };

  /**
   * POST /api/v1/auth/meta/callback
   * Exchanges code for tokens, upgrades to 60-day token, and saves integration.
   */
  handleCallback = async (req: Request, res: Response) => {
    const { code, redirectUri, userId, service, state } = req.body ?? {};

    if (!code || typeof code !== "string") {
      throw new ApiError(400, "Authorization code is required");
    }

    const data = await metaService.exchangeCodeAndSaveIntegration({
      code,
      redirectUri: typeof redirectUri === "string" ? redirectUri : undefined,
      userId: typeof userId === "string" ? userId : undefined,
      service: typeof service === "string" ? service : undefined,
      state: typeof state === "string" ? state : undefined,
    });

    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          data,
          `${data.platform} account connected successfully via Meta`,
        ),
      );
  };

  /**
   * GET /api/v1/auth/meta/status?platform=facebook|instagram
   * Checks current connection status for Facebook or Instagram.
   */
  getStatus = async (req: Request, res: Response) => {
    const platformQuery = (req.query.platform as string | undefined)?.toLowerCase();
    const platform: MetaServiceType =
      platformQuery === "instagram" || req.path.includes("instagram")
        ? "instagram"
        : "facebook";

    const userId = req.query.userId as string | undefined;
    const data = await metaService.getStatus(platform, userId);

    return res
      .status(200)
      .json(new ApiResponse(200, data, `${platform} status fetched successfully`));
  };
}

export const metaController = new MetaController();
