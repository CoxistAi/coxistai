import { prisma } from "../../prisma/client.ts";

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
   */
  async upsertUser(params: { email: string; username: string }) {
    const { email, username } = params;
    return prisma.user.upsert({
      where: { email },
      update: { username },
      create: {
        email,
        username,
      },
    });
  }
}

export const userRepository = new UserRepository();
