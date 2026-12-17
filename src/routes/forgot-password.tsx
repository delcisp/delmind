import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import { RecoveryForm } from "@/components/auth/auth-forms";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/forgot-password")({
  head: () =>
    pageHead(
      "Recuperar senha | DelMind",
      "Experimente o fluxo de recuperação de senha da sua conta DelMind.",
    ),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  return (
    <AuthLayout
      title="Redefina sua senha"
      description="Informe seu e-mail para experimentar a recuperação de conta."
      footer={
        <>
          Lembrou sua senha?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Voltar para entrar
          </Link>
        </>
      }
    >
      <RecoveryForm />
    </AuthLayout>
  );
}
