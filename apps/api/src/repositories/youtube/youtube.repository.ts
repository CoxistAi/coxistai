import { prisma } from "../../prisma/client.ts";

export class YouTubeRepository {
  /**
   * Find or create the default user for development/demo.
   */
  async getOrCreateDefaultUser(email = "creator@coxist.ai", username = "creator") {
    return prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        email,
        username,
      },
    });
  }

  /**
   * Find active YouTube integration for a user.
   */
  async findYouTubeIntegration(userId: string) {
    return prisma.integration.findUnique({
      where: {
        userId_platform: {
          userId,
          platform: "YOUTUBE",
        },
      },
      include: {
        youtube: true,
      },
    });
  }

  /**
   * Save or update YouTube OAuth credential records.
   */
  async upsertYouTubeIntegration(params: {
    userId: string;
    channelUserId: string;
    accessTokenEnc: string;
    refreshTokenEnc?: string | null;
    scopes: string[];
    tokenExpiresAt?: Date;
  }) {
    const {
      userId,
      channelUserId,
      accessTokenEnc,
      refreshTokenEnc,
      scopes,
      tokenExpiresAt,
    } = params;

    // 1. Upsert parent Integration record
    const integration = await prisma.integration.upsert({
      where: {
        userId_platform: {
          userId,
          platform: "YOUTUBE",
        },
      },
      update: {
        status: "ACTIVE",
        lastSyncedAt: new Date(),
      },
      create: {
        userId,
        platform: "YOUTUBE",
        status: "ACTIVE",
        lastSyncedAt: new Date(),
      },
    });

    // 2. Upsert child YouTubeIntegration record
    const youtube = await prisma.youTubeIntegration.upsert({
      where: {
        integrationId: integration.id,
      },
      update: {
        channelUserId,
        accessTokenEnc,
        ...(refreshTokenEnc ? { refreshTokenEnc } : {}),
        scopes,
        tokenExpiresAt: tokenExpiresAt ?? null,
      },
      create: {
        integrationId: integration.id,
        channelUserId,
        accessTokenEnc,
        refreshTokenEnc: refreshTokenEnc ?? null,
        scopes,
        tokenExpiresAt: tokenExpiresAt ?? null,
      },
    });

    return { integration, youtube };
  }

  /**
   * Disconnect YouTube integration.
   */
  async disconnectYouTubeIntegration(userId: string) {
    return prisma.integration.delete({
      where: {
        userId_platform: {
          userId,
          platform: "YOUTUBE",
        },
      },
    });
  }
}

export const youtubeRepository = new YouTubeRepository();
