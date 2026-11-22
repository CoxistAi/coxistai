import { prisma } from "@/prisma/client";

export class MetaRepository {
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
   * Upsert a Facebook integration and its encrypted tokens.
   */
  async upsertFacebookIntegration(params: {
    userId: string;
    accessTokenEnc: string;
    tokenType: string;
    expiresIn: number;
    tokenExpiresAt: Date | null;
    scopes: string[];
  }) {
    const { userId, accessTokenEnc, tokenType, expiresIn, tokenExpiresAt, scopes } =
      params;

    return prisma.$transaction(async (tx) => {
      const integration = await tx.integration.upsert({
        where: {
          userId_platform: {
            userId,
            platform: "FACEBOOK",
          },
        },
        update: {
          status: "ACTIVE",
          lastSyncedAt: new Date(),
        },
        create: {
          userId,
          platform: "FACEBOOK",
          status: "ACTIVE",
          lastSyncedAt: new Date(),
        },
      });

      const fbIntegration = await tx.facebookIntegration.upsert({
        where: {
          integrationId: integration.id,
        },
        update: {
          accessTokenEnc,
          tokenType,
          expiresIn,
          tokenExpiresAt,
          scopes,
        },
        create: {
          integrationId: integration.id,
          accessTokenEnc,
          tokenType,
          expiresIn,
          tokenExpiresAt,
          scopes,
        },
      });

      return { integration, fbIntegration };
    });
  }

  /**
   * Upsert an Instagram integration and its encrypted tokens.
   */
  async upsertInstagramIntegration(params: {
    userId: string;
    instagramUserId: string;
    accessTokenEnc: string;
    tokenExpiresAt: Date | null;
    scopes: string[];
  }) {
    const { userId, instagramUserId, accessTokenEnc, tokenExpiresAt, scopes } =
      params;

    return prisma.$transaction(async (tx) => {
      const integration = await tx.integration.upsert({
        where: {
          userId_platform: {
            userId,
            platform: "INSTAGRAM",
          },
        },
        update: {
          status: "ACTIVE",
          lastSyncedAt: new Date(),
        },
        create: {
          userId,
          platform: "INSTAGRAM",
          status: "ACTIVE",
          lastSyncedAt: new Date(),
        },
      });

      const igIntegration = await tx.instagramIntegration.upsert({
        where: {
          integrationId: integration.id,
        },
        update: {
          instagramUserId,
          accessTokenEnc,
          tokenExpiresAt,
          scopes,
        },
        create: {
          integrationId: integration.id,
          instagramUserId,
          accessTokenEnc,
          tokenExpiresAt,
          scopes,
        },
      });

      return { integration, igIntegration };
    });
  }

  /**
   * Find existing Facebook integration by userId.
   */
  async findFacebookIntegration(userId: string) {
    return prisma.integration.findUnique({
      where: {
        userId_platform: {
          userId,
          platform: "FACEBOOK",
        },
      },
      include: {
        facebook: true,
      },
    });
  }

  /**
   * Find existing Instagram integration by userId.
   */
  async findInstagramIntegration(userId: string) {
    return prisma.integration.findUnique({
      where: {
        userId_platform: {
          userId,
          platform: "INSTAGRAM",
        },
      },
      include: {
        instagram: true,
      },
    });
  }
}

export const metaRepository = new MetaRepository();
