import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import { ResetPasswordForm } from "@/components/auth/auth-forms";
import { isDemoMode } from "@/services/config";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead(
      "Escolha uma nova senha | DelMind",
      "Experimente o formulário de nova senha no fluxo de recuperação da demonstração.",
    ),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  return (
    <AuthLayout
      title="Escolha uma nova senha"
      description={
        isDemoMode
          ? "Use pelo menos oito caracteres. Esta demonstração valida o formulário sem alterar uma conta."
          : "Use o link de recuperação recebido para definir uma nova senha."
      }
      footer={
        <Link to="/login" className="font-medium text-primary hover:underline">
          Voltar para entrar
        </Link>
      }
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
}
