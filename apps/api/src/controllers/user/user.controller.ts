import type { Request, Response } from "express";
import { userService } from "../../services/user/user.service.js";
import { ApiResponse } from "@repo/shared/utils/apiResponse.util.js";

export class UserController {
  /**
   * POST /api/v1/users
   * Creates or gets a user by email (no password needed).
   */
  createUser = async (req: Request, res: Response) => {
    const { email, username } = req.body;
    const user = await userService.createOrGetUser({ email, username });

    return res
      .status(201)
      .json(new ApiResponse(201, user, "User created/retrieved successfully"));
  };

  /**
   * GET /api/v1/users/:id
   * Fetch user by id.
   */
  getUserById = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const user = await userService.getUserById(id);

    return res
      .status(200)
      .json(new ApiResponse(200, user, "User retrieved successfully"));
  };

  /**
   * GET /api/v1/users/email/:email
   * Fetch user by email.
   */
  getUserByEmail = async (req: Request, res: Response) => {
    const email = req.params.email as string;
    const user = await userService.getUserByEmail(email);

    return res
      .status(200)
      .json(new ApiResponse(200, user, "User retrieved successfully"));
  };
}

export const userController = new UserController();
