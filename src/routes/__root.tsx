import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  redirect,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "@/hooks/use-theme";
import { AppFrame } from "@/components/layout/app-frame";
import { authService } from "@/services/auth-service";
import { isDemoMode } from "@/services/config";
import { LoadingState } from "@/components/shared/data-state";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl font-bold text-primary">404</p>
        <h1 className="mt-4 font-display text-xl font-semibold">Esta página está fora do escopo</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          A página solicitada não existe ou pode ter sido movida.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          Voltar à visão geral
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold">Esta página não foi carregada</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Algo interrompeu o espaço de trabalho. Tente novamente para voltar aos seus documentos.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="h-9 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            Tentar novamente
          </button>
          <Link
            to="/"
            className="inline-flex h-9 items-center rounded-md border px-4 text-sm font-medium"
          >
            Ir para o início
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  ssr: isDemoMode,
  beforeLoad: async ({ context, location }) => {
    const publicRoutes = ["/login", "/register", "/forgot-password", "/reset-password"];
    if (isDemoMode) return { user: await authService.me() };
    if (publicRoutes.includes(location.pathname)) return { user: null };
    const user = await context.queryClient.fetchQuery({
      queryKey: ["session"],
      queryFn: () => authService.me(),
      staleTime: 30_000,
      retry: false,
    });
    if (!user) throw redirect({ to: "/login" });
    return { user };
  },
  pendingComponent: LoadingState,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DelMind — Inteligência de Documentos com IA" },
      {
        name: "description",
        content: "Transforme documentos em respostas que você pode verificar com o DelMind.",
      },
      { name: "author", content: "DelMind" },
      { property: "og:title", content: "DelMind — Inteligência de Documentos com IA" },
      {
        property: "og:description",
        content: "Transforme documentos em respostas que você pode verificar com o DelMind.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AppFrame />
        <Toaster position="bottom-right" containerAriaLabel="Notificações" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
