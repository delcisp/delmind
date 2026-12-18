import { useQueryClient } from "@tanstack/react-query";
import { useNavigate, useRouteContext, useRouter } from "@tanstack/react-router";
import { authService } from "@/services/auth-service";
export function useAuth() {
  const { user } = useRouteContext({ from: "__root__" });
  const queryClient = useQueryClient();
  const router = useRouter();
  const navigate = useNavigate();
  return {
    user,
    async refreshSession() {
      queryClient.removeQueries({ queryKey: ["session"] });
      await router.invalidate();
    },
    async logout() {
      await authService.logout();
      queryClient.clear();
      await navigate({ to: "/login" });
    },
  };
}
