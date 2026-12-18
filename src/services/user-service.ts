import type { UserProfile } from "@/types";
import { apiClient } from "./api/client";
import { userSchema, parseContract } from "./api/contracts";
import { selectService } from "./config";
import { mockUserService } from "./mock/user-service";
export interface UserService {
  get(): Promise<UserProfile>;
  update(input: Pick<UserProfile, "name" | "email" | "workspace">): Promise<UserProfile>;
}
export const httpUserService: UserService = {
  async get() {
    return parseContract(userSchema, await apiClient<unknown>("/users/me"));
  },
  async update(input) {
    return parseContract(
      userSchema,
      await apiClient<unknown>("/users/me", { method: "PATCH", body: JSON.stringify(input) }),
    );
  },
};
export const userService = selectService<UserService>(mockUserService, httpUserService);
