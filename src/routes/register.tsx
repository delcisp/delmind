import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import { RegisterForm } from "@/components/auth/auth-forms";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/register")({
  head: () =>
    pageHead(
      "Criar perfil | DelMind",
      "Crie um perfil local de demonstração para o espaço de inteligência documental DelMind.",
    ),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <AuthLayout
      title="Comece com o DelMind"
      description="Configure seu perfil local de demonstração e explore a inteligência documental."
      footer={
        <>
          Já tem um perfil?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Entrar
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthLayout>
  );
}
