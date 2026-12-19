import { prisma } from "@/prisma/client";

export class YouTubeRepository {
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
   * Atomically save or update YouTube OAuth credential records.
   * Leaves lastSyncedAt null on initial connection until an analytics sync runs.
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

    return prisma.$transaction(async (tx) => {
      const integration = await tx.integration.upsert({
        where: {
          userId_platform: {
            userId,
            platform: "YOUTUBE",
          },
        },
        update: {
          status: "ACTIVE",
        },
        create: {
          userId,
          platform: "YOUTUBE",
          status: "ACTIVE",
          lastSyncedAt: null,
        },
      });

      const youtube = await tx.youTubeIntegration.upsert({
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
    });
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
