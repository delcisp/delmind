import { useEffect } from "react";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

const authRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];

export function AppFrame() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const queryClient = useQueryClient();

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
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
