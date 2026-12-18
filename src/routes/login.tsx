import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import { LoginForm } from "@/components/auth/auth-forms";
import { isDemoMode } from "@/services/config";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/login")({
  head: () =>
    pageHead(
      "Entrar | DelMind",
      "Acesse o espaço de demonstração de inteligência documental do DelMind.",
    ),
  component: LoginPage,
});

function LoginPage() {
  return (
    <AuthLayout
      title="Boas-vindas de volta"
      description="Entre para continuar explorando seu espaço de documentos."
      footer={
        <>
          Novo no DelMind?{" "}
          <Link to="/register" className="font-medium text-primary hover:underline">
            {isDemoMode ? "Criar um perfil de demonstração" : "Criar conta"}
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthLayout>
  );
}
