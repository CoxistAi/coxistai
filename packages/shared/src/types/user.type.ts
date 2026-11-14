export interface UserProfile {
  id: string;
  email: string;
  username: string;
  createdAt: string;
}

export interface CreateUserPayload {
  email: string;
  username?: string;
}
