import { demoProfile } from "./auth-service";
import type { UserProfile } from "@/types";
let profile = { ...demoProfile };
export const mockUserService = {
  async get(): Promise<UserProfile> {
    return { ...profile };
  },
  async update(input: Pick<UserProfile, "name" | "email" | "workspace">): Promise<UserProfile> {
    profile = { ...profile, ...input };
    return { ...profile };
  },
};
