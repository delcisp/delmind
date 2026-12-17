import { createFileRoute, Link } from "@tanstack/react-router";
import { AuthLayout } from "@/components/auth/auth-layout";
import { RegisterForm } from "@/components/auth/auth-forms";
import { pageHead } from "@/lib/metadata";

export const Route = createFileRoute("/register")({
  head: () =>
    pageHead(
      "Create profile | DelMind",
      "Create a local demo profile for the DelMind document intelligence workspace.",
    ),
  component: RegisterPage,
});

function RegisterPage() {
  return (
    <AuthLayout
      title="Start with DelMind"
      description="Set up your local demo profile and explore document intelligence."
      footer={
        <>
          Already have a profile?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthLayout>
  );
}
