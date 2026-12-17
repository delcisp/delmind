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
    defaultValues: { email: "delciane@exemplo.com", password: "delmind-demo" },
  });
  const submit = () =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        toast.success("Boas-vindas à demonstração do DelMind");
        navigate({ to: "/" });
        resolve();
      }, 500);
    });
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="login-email">Endereço de e-mail</Label>
        <Input id="login-email" type="email" autoComplete="email" {...register("email")} />
        <FieldError message={errors.email?.message} />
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
          type="password"
          autoComplete="current-password"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {isSubmitting && <LoaderCircle className="animate-spin" />}Entrar na demonstração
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
        toast.success("Perfil de demonstração pronto");
        navigate({ to: "/" });
        resolve();
      }, 500);
    });
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="register-name">Nome completo</Label>
        <Input
          id="register-name"
          autoComplete="name"
          placeholder="Seu nome"
          {...register("name")}
        />
        <FieldError message={errors.name?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="register-email">E-mail profissional</Label>
        <Input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="voce@empresa.com"
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="register-password">Senha</Label>
        <Input
          id="register-password"
          type="password"
          autoComplete="new-password"
          placeholder="Pelo menos 8 caracteres"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
        {isSubmitting && <LoaderCircle className="animate-spin" />}Criar perfil de demonstração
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
        <h2 className="mt-3 text-sm font-semibold">Dados de recuperação validados</h2>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">
          Esta é uma demonstração de interface, portanto nenhum e-mail foi enviado. Conecte sua API
          para ativar a recuperação de conta.
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Button asChild>
            <Link to="/reset-password">Abrir formulário de redefinição</Link>
          </Button>
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Tentar outro e-mail
          </Button>
        </div>
      </div>
    );
  return (
    <form onSubmit={handleSubmit(() => setSubmitted(true))} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="recovery-email">Endereço de e-mail</Label>
        <Input
          id="recovery-email"
          type="email"
          autoComplete="email"
          placeholder="voce@empresa.com"
          {...register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full">
        Validar pedido de recuperação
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
    toast.success("Formulário de senha validado; nenhuma senha foi alterada nesta demonstração");
    navigate({ to: "/login" });
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="reset-password">Nova senha</Label>
        <Input
          id="reset-password"
          type="password"
          autoComplete="new-password"
          {...register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="reset-confirm-password">Confirmar nova senha</Label>
        <Input
          id="reset-confirm-password"
          type="password"
          autoComplete="new-password"
          {...register("confirmPassword")}
        />
        <FieldError message={errors.confirmPassword?.message} />
      </div>
      <Button type="submit" className="mt-2 w-full">
        Validar nova senha
      </Button>
    </form>
  );
}
