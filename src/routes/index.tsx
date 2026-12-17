import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  FileText,
  Files,
  FolderClosed,
  History,
  MessageSquareText,
  Plus,
  Sparkles,
  Upload,
  XCircle,
} from "lucide-react";
import {
  activityQueryOptions,
  collectionsQueryOptions,
  conversationsQueryOptions,
  documentsQueryOptions,
} from "@/lib/queries";
import { pageHead } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/page-header";
import { RouteError } from "@/components/shared/route-error";
import { DocumentStatusBadge, DocumentTypeBadge } from "@/components/documents/document-ui";
import { UploadDialog } from "@/components/documents/upload-dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/")({
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(documentsQueryOptions),
      context.queryClient.ensureQueryData(conversationsQueryOptions),
      context.queryClient.ensureQueryData(activityQueryOptions),
      context.queryClient.ensureQueryData(collectionsQueryOptions),
    ]),
  head: () =>
    pageHead(
      "Visão geral | DelMind",
      "Acompanhe o processamento de documentos, a atividade recente e retome o trabalho no seu espaço DelMind.",
    ),
  component: Dashboard,
  errorComponent: RouteError,
});

const activityIcons = {
  upload: Upload,
  chat: MessageSquareText,
  collection: FolderClosed,
  processing: Clock3,
};

function Dashboard() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const { data: documents } = useSuspenseQuery(documentsQueryOptions);
  const { data: conversations } = useSuspenseQuery(conversationsQueryOptions);
  const { data: activity } = useSuspenseQuery(activityQueryOptions);
  const { data: collections } = useSuspenseQuery(collectionsQueryOptions);
  const completed = documents.filter((document) => document.status === "completed").length;
  const processing = documents.filter((document) => document.status === "processing").length;
  const failed = documents.filter((document) => document.status === "failed").length;
  const stats = [
    {
      label: "Total de documentos",
      value: documents.length,
      detail: `${documents.length} no seu espaço`,
      icon: Files,
      tone: "bg-primary/10 text-primary",
    },
    {
      label: "Processados",
      value: completed,
      detail: "Prontos para pesquisa",
      icon: CheckCircle2,
      tone: "bg-success/10 text-success",
    },
    {
      label: "Processando",
      value: processing,
      detail: "Geralmente em menos de 2 min",
      icon: Clock3,
      tone: "bg-warning/10 text-warning",
    },
    {
      label: "Precisam de atenção",
      value: failed,
      detail: failed ? "Tentar processar novamente" : "Tudo certo por aqui",
      icon: XCircle,
      tone: "bg-destructive/10 text-destructive",
    },
    {
      label: "Conversas",
      value: conversations.length,
      detail: "Em todos os seus documentos",
      icon: MessageSquareText,
      tone: "bg-info/10 text-info",
    },
  ];

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-6 lg:px-8 lg:py-8">
      <PageHeader
        eyebrow="Visão geral do espaço"
        title="Olá, Delciane"
        description="Sua base de conhecimento está atualizada. Continue de onde parou ou faça uma nova pergunta."
        actions={
          <>
            <Button asChild variant="outline" className="hidden sm:inline-flex">
              <Link to="/assistant">
                <Sparkles />
                Perguntar ao DelMind
              </Link>
            </Button>
            <Button onClick={() => setUploadOpen(true)}>
              <Plus />
              Enviar documento
            </Button>
          </>
        }
      />

      <section
        aria-label="Métricas do espaço de trabalho"
        className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border bg-card p-4 shadow-[0_1px_2px_color-mix(in_oklab,var(--foreground)_3%,transparent)]"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
              <span className={`grid size-7 place-items-center rounded-md ${stat.tone}`}>
                <stat.icon className="size-3.5" />
              </span>
            </div>
            <p className="mt-2 font-display text-[28px] font-bold tracking-[-0.04em]">
              {stat.value}
            </p>
            <p className="mt-1 truncate text-[11px] text-muted-foreground">{stat.detail}</p>
          </div>
        ))}
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.75fr)]">
        <section className="min-w-0 overflow-hidden rounded-lg border bg-card">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div>
              <h2 className="font-display text-sm font-semibold">Documentos recentes</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Adicionados recentemente à sua base de conhecimento
              </p>
            </div>
            <Button asChild variant="ghost" size="sm" className="text-xs text-muted-foreground">
              <Link to="/documents" activeOptions={{ exact: true }}>
                Ver todos
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="divide-y">
            {documents.slice(0, 5).map((document) => (
              <div
                key={document.id}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 transition-colors hover:bg-secondary/25 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <DocumentTypeBadge type={document.fileType} />
                  <div className="min-w-0">
                    <Link
                      to="/documents/$documentId"
                      params={{ documentId: document.id }}
                      className="block truncate text-[13px] font-medium hover:text-primary"
                    >
                      {document.name}
                    </Link>
                    <p className="mt-1 truncate text-[11px] text-muted-foreground">
                      {document.collectionName} · {document.size}
                    </p>
                  </div>
                </div>
                <div className="hidden sm:block">
                  <DocumentStatusBadge status={document.status} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="relative overflow-hidden rounded-lg border border-primary/25 bg-card p-5">
            <div className="absolute inset-x-0 top-0 h-px bg-primary/60" />
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="size-4" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em]">
                IA DelMind
              </span>
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold leading-7 tracking-tight">
              O que você gostaria de entender?
            </h2>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Pergunte em todos os seus documentos e receba uma resposta com evidências diretas,
              página por página.
            </p>
            <div className="mt-4 space-y-2">
              {["Resuma minha estratégia do Q3", "Compare os temas das pesquisas com clientes"].map(
                (suggestion) => (
                  <Link
                    key={suggestion}
                    to="/assistant"
                    className="flex items-center justify-between rounded-md border bg-secondary/35 px-3 py-2.5 text-xs text-secondary-foreground transition-colors hover:border-primary/30 hover:bg-primary/5"
                  >
                    {suggestion}
                    <ArrowRight className="size-3.5 text-muted-foreground" />
                  </Link>
                ),
              )}
            </div>
            <Button asChild className="mt-4 w-full">
              <Link to="/assistant">
                Iniciar uma conversa
                <ArrowRight />
              </Link>
            </Button>
          </section>
          <section className="rounded-lg border bg-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold">Base de conhecimento</h2>
              <Link to="/collections" className="text-[11px] font-medium text-primary">
                Gerenciar
              </Link>
            </div>
            <div className="mt-4 space-y-4">
              {collections.map((collection, index) => (
                <div key={collection.id}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2">
                      <span
                        className={`size-2 rounded-full ${["bg-primary", "bg-info", "bg-success", "bg-warning"][index] ?? "bg-primary"}`}
                      />
                      {collection.name}
                    </span>
                    <span className="text-muted-foreground">
                      {
                        documents.filter((document) => document.collectionId === collection.id)
                          .length
                      }
                    </span>
                  </div>
                  <Progress
                    value={
                      documents.length
                        ? (documents.filter((document) => document.collectionId === collection.id)
                            .length /
                            documents.length) *
                          100
                        : 0
                    }
                    className="mt-2 h-1"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="mt-6 rounded-lg border bg-card">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div>
            <h2 className="font-display text-sm font-semibold">Atividade recente</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Os eventos mais recentes do seu espaço
            </p>
          </div>
          <History className="size-4 text-muted-foreground" />
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-4">
          {activity.map((item) => {
            const Icon = activityIcons[item.type];
            return (
              <div
                key={item.id}
                className="flex gap-3 border-b p-5 last:border-b-0 md:border-r xl:border-b-0"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-md bg-secondary text-muted-foreground">
                  <Icon className="size-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium leading-5">{item.title}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{item.description}</p>
                  <p className="mt-2 text-[10px] text-muted-foreground/70">{item.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <p className="mt-5 text-center text-[11px] text-muted-foreground/70">
        <FileText className="mr-1 inline size-3" />
        Espaço de demonstração · Os dados de exemplo ficam nesta sessão do navegador
      </p>
      <UploadDialog open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  );
}
