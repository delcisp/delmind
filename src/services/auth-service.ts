import type { LoginInput, RegisterInput, UserProfile } from "@/types";
import { apiClient, ApiError } from "./api/client";
import { parseContract, userSchema } from "./api/contracts";
import { selectService } from "./config";
import { mockAuthService } from "./mock/auth-service";
export interface AuthService {
  me(): Promise<UserProfile | null>;
  login(input: LoginInput): Promise<void>;
  register(input: RegisterInput): Promise<void>;
  logout(): Promise<void>;
  refresh(): Promise<void>;
  forgotPassword(input: { email: string }): Promise<void>;
  resetPassword(input: { password: string; token: string }): Promise<void>;
}
const post = async (path: string, input?: unknown) => {
  await apiClient<unknown>(path, {
    method: "POST",
    ...(input === undefined ? {} : { body: JSON.stringify(input) }),
  });
};
export const httpAuthService: AuthService = {
  async me() {
    try {
      return parseContract(userSchema, await apiClient<unknown>("/auth/me"));
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return null;
      throw error;
    }
  },
  login: (input) => post("/auth/login", input),
  register: (input) => post("/auth/register", input),
  logout: () => post("/auth/logout"),
  refresh: () => post("/auth/refresh"),
  forgotPassword: (input) => post("/auth/forgot-password", input),
  resetPassword: (input) => post("/auth/reset-password", input),
};
export const authService = selectService<AuthService>(mockAuthService, httpAuthService);
