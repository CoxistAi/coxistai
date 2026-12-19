import { userRepository } from "@/repositories/user/user.repository";
import { ApiError } from "@repo/shared/utils/apiError.util";
import type {
  UserProfile,
  CreateUserPayload,
} from "@repo/shared/types/user.type";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class UserService {
  /**
   * Create or find existing user from email (no password needed).
   */
  async createOrGetUser(payload: CreateUserPayload): Promise<UserProfile> {
    const { email } = payload;

    const trimmedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      throw new ApiError(400, "Valid email address is required");
    }

    const explicitUsername = payload.username?.trim();
    // Default username from email prefix if not supplied (e.g. john@gmail.com -> john)
    const username =
      explicitUsername || trimmedEmail.split("@")[0] || "creator";

    const user = await userRepository.upsertUser({
      email: trimmedEmail,
      username,
      updateUsername: Boolean(explicitUsername),
    });

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      createdAt: user.createdAt.toISOString(),
    };
  }

  /**
   * Get user by ID.
   */
  async getUserById(id: string): Promise<UserProfile> {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new ApiError(404, `User not found with id: ${id}`);
    }

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      createdAt: user.createdAt.toISOString(),
    };
  }

  /**
   * Get user by Email.
   */
  async getUserByEmail(email: string): Promise<UserProfile> {
    const user = await userRepository.findByEmail(email.trim().toLowerCase());
    if (!user) {
      throw new ApiError(404, `User not found with email: ${email}`);
    }

    return {
      id: user.id,
      email: user.email,
      username: user.username,
      createdAt: user.createdAt.toISOString(),
    };
  }
}

export const userService = new UserService();
