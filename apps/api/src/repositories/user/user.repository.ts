import { prisma } from "@/prisma/client";

export class UserRepository {
  /**
   * Find a user by email.
   */
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  /**
   * Find a user by id.
   */
  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  /**
   * Create or update a user without a password (mock / email-based sign-in).
   * Only overwrites username when explicitly provided.
   */
  async upsertUser(params: {
    email: string;
    username: string;
    updateUsername?: boolean;
  }) {
    const { email, username, updateUsername = false } = params;
    return prisma.user.upsert({
      where: { email },
      update: updateUsername ? { username } : {},
      create: {
        email,
        username,
      },
    });
  }

  /**
   * Single source of truth for the default development/demo user.
   */
  async getOrCreateDefaultUser(
    email = "creator@coxist.ai",
    username = "creator",
  ) {
    return this.upsertUser({ email, username, updateUsername: false });
  }
}

export const userRepository = new UserRepository();
