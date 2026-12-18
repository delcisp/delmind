import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { authService } from "@/services/auth-service";
import { isDemoMode } from "@/services/config";
import { errorMessage } from "@/services/api/client";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const loginSchema = z.object({
  email: z.email("Informe um endereço de e-mail válido"),
  password: z.string().min(8, "Use pelo menos 8 caracteres"),
});
const registerSchema = z.object({
  name: z.string().min(2, "Informe seu nome completo"),
  email: z.email("Informe um endereço de e-mail válido"),
  password: z.string().min(8, "Use pelo menos 8 caracteres"),
});
const recoverySchema = z.object({ email: z.email("Informe um endereço de e-mail válido") });
const resetSchema = z
  .object({
    password: z.string().min(8, "Use pelo menos 8 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "As senhas não coincidem",
    path: ["confirmPassword"],
  });

type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;
type RecoveryValues = z.infer<typeof recoverySchema>;
type ResetValues = z.infer<typeof resetSchema>;

function FieldError({ message, id }: { message: string | undefined; id?: string }) {
  return message ? (
    <p id={id} role="alert" className="text-xs text-destructive">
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
    defaultValues: isDemoMode
      ? { email: "delciane@exemplo.com", password: "delmind-demo" }
      : { email: "", password: "" },
  });
  const auth = useAuth();
  const [failure, setFailure] = useState("");
  const submit = async (values: LoginValues) => {
    setFailure("");
    try {
      await authService.login(values);
      if (!isDemoMode && !(await authService.me()))
        throw new Error("A API não confirmou uma sessão. Verifique a configuração dos cookies.");
      await auth.refreshSession();
      toast.success(isDemoMode ? "Boas-vindas à demonstração do DelMind" : "Sessão confirmada");
      await navigate({ to: "/" });
    } catch (error) {
      setFailure(errorMessage(error));
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <FieldError message={failure} />
      <div className="space-y-2">
        <Label htmlFor="login-email">Endereço de e-mail</Label>
        <Input
          id="login-email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          type="email"
          autoComplete="email"
          {...register("email")}
        />
        <FieldError id="login-email-error" message={errors.email?.message} />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="login-password">Senha</Label>
          <Link to="/forgot-password" className="text-xs font-medium text-primary hover:underline">
            Esqueceu a senha?
          </Link>
        </div>
        <Input
          id="login-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "login-password-error" : undefined}
          type="password"
          autoComplete="current-password"
          {...register("password")}
        />
        <FieldError id="login-password-error" message={errors.password?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {isSubmitting && <LoaderCircle className="animate-spin" />}
        {isDemoMode ? "Entrar na demonstração" : "Entrar"}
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
  const [failure, setFailure] = useState("");
  const submit = async (values: RegisterValues) => {
    setFailure("");
    try {
      await authService.register(values);
      toast.success(
        isDemoMode
          ? "Perfil de demonstração pronto"
          : "Cadastro aceito pela API. Entre para confirmar sua sessão.",
      );
      await navigate({ to: isDemoMode ? "/" : "/login" });
    } catch (error) {
      setFailure(errorMessage(error));
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <FieldError message={failure} />
      <div className="space-y-2">
        <Label htmlFor="register-name">Nome completo</Label>
        <Input
          id="register-name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "register-name-error" : undefined}
          autoComplete="name"
          placeholder="Seu nome"
          {...register("name")}
        />
        <FieldError id="register-name-error" message={errors.name?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="register-email">E-mail profissional</Label>
        <Input
          id="register-email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "register-email-error" : undefined}
          type="email"
          autoComplete="email"
          placeholder="voce@empresa.com"
          {...register("email")}
        />
        <FieldError id="register-email-error" message={errors.email?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="register-password">Senha</Label>
        <Input
          id="register-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "register-password-error" : undefined}
          type="password"
          autoComplete="new-password"
          placeholder="Pelo menos 8 caracteres"
          {...register("password")}
        />
        <FieldError id="register-password-error" message={errors.password?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {isSubmitting && <LoaderCircle className="animate-spin" />}
        {isDemoMode ? "Criar perfil de demonstração" : "Criar conta"}
      </Button>
    </form>
  );
}

export function RecoveryForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RecoveryValues>({ resolver: zodResolver(recoverySchema) });
  const [failure, setFailure] = useState("");
  const submit = async (values: RecoveryValues) => {
    setFailure("");
    try {
      await authService.forgotPassword(values);
      setSubmitted(true);
    } catch (error) {
      setFailure(errorMessage(error));
    }
  };
  if (submitted)
    return (
      <div className="rounded-lg border bg-success/5 p-5 text-center">
        <CheckCircle2 className="mx-auto size-7 text-success" />
        <h2 className="mt-3 text-sm font-semibold">
          {isDemoMode ? "Dados de recuperação validados" : "Pedido aceito pela API"}
        </h2>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          {isDemoMode
            ? "Esta é uma demonstração; nenhum e-mail foi enviado."
            : "Se a conta existir, siga as instruções de recuperação enviadas pelo serviço. O frontend não confirma entrega de e-mail."}
        </p>
        <div className="mt-4 flex flex-col gap-2">
          {isDemoMode && (
            <Button asChild>
              <Link to="/reset-password">Abrir formulário de redefinição</Link>
            </Button>
          )}
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Tentar outro e-mail
          </Button>
        </div>
      </div>
    );
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <FieldError message={failure} />
      <div className="space-y-2">
        <Label htmlFor="recovery-email">Endereço de e-mail</Label>
        <Input
          id="recovery-email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "recovery-email-error" : undefined}
          type="email"
          autoComplete="email"
          placeholder="voce@empresa.com"
          {...register("email")}
        />
        <FieldError id="recovery-email-error" message={errors.email?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {isDemoMode ? "Validar pedido de recuperação" : "Solicitar recuperação"}
      </Button>
    </form>
  );
}

export function ResetPasswordForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetValues>({ resolver: zodResolver(resetSchema) });
  const [failure, setFailure] = useState("");
  const submit = async (values: ResetValues) => {
    setFailure("");
    try {
      const token = new URLSearchParams(window.location.search).get("token") ?? "";
      if (!isDemoMode && !token)
        throw new Error(
          "O link de redefinição não contém um token. Solicite um novo link de recuperação.",
        );
      await authService.resetPassword({ password: values.password, token });
      toast.success(
        isDemoMode
          ? "Formulário validado; nenhuma senha foi alterada"
          : "Redefinição aceita pela API",
      );
      await navigate({ to: "/login" });
    } catch (error) {
      setFailure(errorMessage(error));
    }
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <FieldError message={failure} />
      <div className="space-y-2">
        <Label htmlFor="reset-password">Nova senha</Label>
        <Input
          id="reset-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "reset-password-error" : undefined}
          type="password"
          autoComplete="new-password"
          {...register("password")}
        />
        <FieldError id="reset-password-error" message={errors.password?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="reset-confirm-password">Confirmar nova senha</Label>
        <Input
          id="reset-confirm-password"
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={errors.confirmPassword ? "reset-confirm-password-error" : undefined}
          type="password"
          autoComplete="new-password"
          {...register("confirmPassword")}
        />
        <FieldError id="reset-confirm-password-error" message={errors.confirmPassword?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {isDemoMode ? "Validar nova senha" : "Redefinir senha"}
      </Button>
    </form>
  );
}
