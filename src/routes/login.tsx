import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import { LoginForm } from "@/components/auth/auth-forms";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/login")({
  head: () =>
    pageHead("Sign in | DelMind", "Access the DelMind document intelligence demo workspace."),
  component: LoginPage,
});

function LoginPage() {
  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to continue exploring your document workspace."
      footer={
        <>
          New to DelMind?{" "}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Create a demo profile
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthLayout>
  );
}
