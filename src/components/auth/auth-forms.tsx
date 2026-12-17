import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Use at least 8 characters"),
});
const registerSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Use at least 8 characters"),
});
const recoverySchema = z.object({ email: z.email("Enter a valid email address") });
const resetSchema = z
  .object({ password: z.string().min(8, "Use at least 8 characters"), confirmPassword: z.string() })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;
type RecoveryValues = z.infer<typeof recoverySchema>;
type ResetValues = z.infer<typeof resetSchema>;

function FieldError({ message }: { message: string | undefined }) {
  return message ? (
    <p role="alert" className="text-xs text-destructive">
      {message}
    </p>
  ) : null;
}

export function LoginForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "delciane@example.com", password: "delmind-demo" },
  });
  const submit = () =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        toast.success("Welcome to the DelMind demo");
        navigate({ to: "/" });
        resolve();
      }, 500);
    });
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="login-email">Email address</Label>
        <Input id="login-email" type="email" autoComplete="email" {...register("email")} />
        <FieldError message={errors.email?.message} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="login-password">Password</Label>
          <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </div>
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {isSubmitting && <LoaderCircle className="animate-spin" />}Sign in to demo
      </Button>
    </form>
  );
}

export function RegisterForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });
  const submit = () =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        toast.success("Demo profile ready");
        navigate({ to: "/" });
        resolve();
      }, 500);
    });
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="register-name">Full name</Label>
        <Input
          id="register-name"
          autoComplete="name"
          placeholder="Your name"
          {...register("name")}
        />
        <FieldError message={errors.name?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="register-email">Work email</Label>
        <Input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="register-password">Password</Label>
        <Input
          id="register-password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {isSubmitting && <LoaderCircle className="animate-spin" />}Create demo profile
      </Button>
    </form>
  );
}

export function RecoveryForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RecoveryValues>({ resolver: zodResolver(recoverySchema) });
  if (submitted)
    return (
      <div className="rounded-lg border bg-success/5 p-5 text-center">
        <CheckCircle2 className="mx-auto size-7 text-success" />
        <h2 className="mt-3 text-sm font-semibold">Recovery details validated</h2>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          This is a frontend demo, so no email was sent. Connect your API to enable account
          recovery.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Button asChild>
            <Link to="/reset-password">Open demo reset form</Link>
          </Button>
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Try another email
          </Button>
        </div>
      </div>
    );
  return (
    <form onSubmit={handleSubmit(() => setSubmitted(true))} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="recovery-email">Email address</Label>
        <Input
          id="recovery-email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full">
        Validate recovery request
      </Button>
    </form>
  );
}

export function ResetPasswordForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetValues>({ resolver: zodResolver(resetSchema) });
  const submit = () => {
    toast.success("Password form validated; no password was changed in this demo");
    navigate({ to: "/login" });
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="reset-password">New password</Label>
        <Input
          id="reset-password"
          type="password"
          autoComplete="new-password"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="reset-confirm-password">Confirm new password</Label>
        <Input
          id="reset-confirm-password"
          type="password"
          autoComplete="new-password"
          {...register("confirmPassword")}
        />
        <FieldError message={errors.confirmPassword?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full">
        Validate new password
      </Button>
    </form>
  );
}
