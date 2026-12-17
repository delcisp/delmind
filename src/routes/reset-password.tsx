import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import { ResetPasswordForm } from "@/components/auth/auth-forms";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead(
      "Choose a new password | DelMind",
      "Try the DelMind new-password form in the frontend demo recovery flow.",
    ),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  return (
    <AuthLayout
      title="Choose a new password"
      description="Use at least eight characters. This demo validates the form without changing an account."
      footer={
        <Link to="/login" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      }
    >
      <ResetPasswordForm />
    </AuthLayout>
  );
}
