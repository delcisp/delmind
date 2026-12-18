import { useEffect } from "react";
import { Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { isDemoMode } from "@/services/config";
import { onSessionExpired } from "@/services/api/client";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];

export function AppFrame() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  useEffect(
    () =>
      onSessionExpired(() => {
        if (isDemoMode || authRoutes.includes(pathname)) return;
        queryClient.clear();
        toast.error("Sua sessão expirou. Entre novamente.");
        navigate({ to: "/login" });
      }),
    [queryClient, navigate, pathname],
  );

  useEffect(() => {
    const refresh = () => queryClient.invalidateQueries({ queryKey: ["documents"] });
    window.addEventListener("delmind:documents-changed", refresh);
    return () => window.removeEventListener("delmind:documents-changed", refresh);
  }, [queryClient]);

  if (authRoutes.includes(pathname)) return <Outlet />;

  return (
    <SidebarProvider className="bg-background">
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <AppHeader />
        <div className="min-w-0 flex-1">
          {isDemoMode && (
            <div
              role="status"
              className="border-b bg-primary/5 px-4 py-2 text-center text-xs text-muted-foreground"
            >
              Modo demonstração · Dados fictícios, sem processamento real ou criação de contas.
            </div>
          )}
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
