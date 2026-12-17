import type { ReactNode } from "react";
import { ArrowLeft, CheckCircle2, FileText, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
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
            Document intelligence, made clear
          </div>
          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.15] tracking-[-0.045em]">
            Your documents.
            <br />
            Finally part of the
            <br />
            <span className="text-primary">conversation.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            Search less. Understand more. DelMind turns your files into reliable answers with
            evidence you can verify.
          </p>
          <div className="mt-9 rounded-xl border bg-background p-5 shadow-[0_24px_60px_color-mix(in_oklab,var(--background)_55%,transparent)]">
            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="grid size-6 place-items-center rounded-md bg-primary text-primary-foreground">
                <Sparkles className="size-3" />
              </span>
              Answer from your knowledge base
            </div>
            <p className="mt-4 text-xs leading-6 text-muted-foreground">
              The Q3 strategy prioritizes{" "}
              <strong className="font-medium text-foreground">
                trustworthy answers, frictionless capture, and team collaboration.
              </strong>
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-md border bg-secondary/35 p-3">
              <FileText className="size-4 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[11px] font-medium">Q3 Product Strategy.pdf</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">
                  Page 6 · Product priorities
                </p>
              </div>
              <CheckCircle2 className="size-4 text-success" />
            </div>
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground">© 2026 DelMind · Frontend demo</p>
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
            Back to demo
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
          Demo authentication only. No account is created and no credentials are sent.
        </p>
      </main>
    </div>
  );
}
