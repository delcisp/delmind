import type { LoginInput, RegisterInput, UserProfile } from "@/types";
export const demoProfile: UserProfile = {
  id: "demo-user",
  name: "Delciane Souza",
  email: "delciane@exemplo.com",
  workspace: "Espaço Northstar",
};
export const mockAuthService = {
  async me(): Promise<UserProfile | null> {
    return { ...demoProfile };
  },
  async login(_input: LoginInput): Promise<void> {},
  async register(_input: RegisterInput): Promise<void> {},
  async logout(): Promise<void> {},
  async refresh(): Promise<void> {},
  async forgotPassword(_input: { email: string }): Promise<void> {},
  async resetPassword(_input: { password: string; token: string }): Promise<void> {},
};
