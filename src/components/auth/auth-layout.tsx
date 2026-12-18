import type { ReactNode } from "react";
import { ArrowLeft, CheckCircle2, FileText, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { isDemoMode } from "@/services/config";
import { Logo } from "@/components/brand/logo";

export function AuthLayout({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[0.95fr_1.05fr]">
      <aside className="relative hidden overflow-hidden border-r bg-card p-10 lg:flex lg:flex-col xl:p-14">
        <div className="absolute -right-32 -top-32 size-80 rounded-full bg-primary/8 blur-3xl" />
        <Logo />
        <div className="relative my-auto max-w-lg py-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1.5 text-[11px] font-medium text-primary">
            <Sparkles className="size-3" />
            Inteligência documental com clareza
          </div>
          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.15] tracking-[-0.045em]">
            Seus documentos.
            <br />
            Agora parte da
            <br />
            <span className="text-primary">conversa.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            Pesquise menos. Entenda mais. O DelMind transforma seus arquivos em respostas confiáveis
            com evidências que você pode verificar.
          </p>
          <div className="mt-9 rounded-xl border bg-background p-5 shadow-[0_24px_60px_color-mix(in_oklab,var(--background)_55%,transparent)]">
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="grid size-6 place-items-center rounded-md bg-primary text-primary-foreground">
                <Sparkles className="size-3" />
              </span>
              Exemplo ilustrativo de resposta
            </div>
            <p className="mt-4 text-xs leading-6 text-muted-foreground">
              A estratégia do Q3 prioriza{" "}
              <strong className="font-medium text-foreground">
                respostas confiáveis, captura sem atrito e colaboração em equipe.
              </strong>
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-md border bg-secondary/35 p-3">
              <FileText className="size-4 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium">Estratégia de Produto Q3.pdf</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  Página 6 · Prioridades de produto
                </p>
              </div>
              <CheckCircle2 className="size-4 text-success" />
            </div>
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground">
          © 2026 DelMind · Inteligência documental
        </p>
      </aside>
      <main className="flex min-h-screen flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between lg:justify-end">
          <Link to="/" className="lg:hidden">
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {isDemoMode ? "Voltar à demonstração" : "Voltar ao início"}
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-[-0.035em]">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
          </div>
          <div className="mt-7">{children}</div>
          <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
        </div>
        <p className="text-center text-[10px] leading-5 text-muted-foreground">
          {isDemoMode
            ? "Autenticação apenas para demonstração. Nenhuma conta é criada e nenhuma credencial é enviada."
            : "A autenticação utiliza a API independente do DelMind. Sua sessão depende da configuração segura de cookies no servidor."}
        </p>
      </main>
    </div>
  );
}
