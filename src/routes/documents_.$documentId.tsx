import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  CalendarDays,
  FileText,
  FolderClosed,
  MessageSquareText,
  UserRound,
} from "lucide-react";
import { documentQueryOptions } from "@/lib/queries";
import { pageHead } from "@/lib/metadata";
import { DocumentStatusBadge, DocumentTypeBadge } from "@/components/documents/document-ui";
import { DocumentViewer } from "@/components/documents/document-viewer";
import { RouteError } from "@/components/shared/route-error";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/documents_/$documentId")({
  validateSearch: (search): { page?: number; highlight?: boolean } => {
    const page = Number(search["page"]);
    return {
      ...(Number.isInteger(page) && page > 0 ? { page } : {}),
      ...(search["highlight"] === "true" ? { highlight: true } : {}),
    };
  },
  loader: async ({ context, params }) => {
    const document = await context.queryClient.ensureQueryData(
      documentQueryOptions(params.documentId),
    );
    if (!document) throw notFound();
    return document;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData ? `${loaderData.name} | DelMind` : "Documento não encontrado | DelMind",
      loaderData?.summary ?? "O documento DelMind solicitado não foi encontrado.",
    ),
  component: DocumentDetails,
  errorComponent: RouteError,
  notFoundComponent: () => (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
      <FileText className="size-8 text-muted-foreground" />
      <h1 className="mt-4 font-display text-xl font-semibold">Documento não encontrado</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Ele pode ter sido removido desta sessão de demonstração.
      </p>
      <Button asChild className="mt-5">
        <Link to="/documents">Voltar à biblioteca</Link>
      </Button>
    </div>
  ),
});

function DocumentDetails() {
  const { documentId } = Route.useParams();
  const { data: document } = useSuspenseQuery(documentQueryOptions(documentId));
  const search = Route.useSearch();
  if (!document) return null;

  return (
    <div className="mx-auto max-w-[1700px] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="flex min-w-0 items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="shrink-0 text-muted-foreground">
            <Link to="/documents" aria-label="Voltar aos documentos">
              <ArrowLeft />
            </Link>
          </Button>
          <DocumentTypeBadge type={document.fileType} />
          <div className="min-w-0">
            <h1 className="truncate font-display text-lg font-semibold tracking-tight">
              {document.name}
            </h1>
            <p className="mt-1 text-xs text-muted-foreground">
              {document.collectionName} · {document.size}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 lg:ml-auto">
          <DocumentStatusBadge status={document.status} />
          <Button asChild size="sm">
            <Link to="/assistant" search={{ document: document.id }}>
              <MessageSquareText />
              Perguntar sobre este documento
            </Link>
          </Button>
        </div>
      </div>
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_290px]">
        <DocumentViewer
          document={document}
          initialPage={search.page ?? 1}
          highlight={search.highlight}
        />
        <aside className="space-y-4 xl:sticky xl:top-[84px]">
          <section className="rounded-lg border bg-card p-5">
            <h2 className="font-display text-sm font-semibold">Resumo do documento</h2>
            <p className="mt-3 text-xs leading-6 text-muted-foreground">{document.summary}</p>
            <Button asChild variant="outline" size="sm" className="mt-4 w-full">
              <Link to="/assistant" search={{ document: document.id }}>
                <MessageSquareText />
                Explorar com IA
              </Link>
            </Button>
          </section>
          <section className="rounded-lg border bg-card p-5">
            <h2 className="font-display text-sm font-semibold">Detalhes</h2>
            <dl className="mt-4 space-y-4 text-xs">
              <div className="flex gap-3">
                <FolderClosed className="mt-0.5 size-3.5 text-muted-foreground" />
                <div>
                  <dt className="text-muted-foreground">Coleção</dt>
                  <dd className="mt-1 font-medium">{document.collectionName}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <UserRound className="mt-0.5 size-3.5 text-muted-foreground" />
                <div>
                  <dt className="text-muted-foreground">Enviado por</dt>
                  <dd className="mt-1 font-medium">{document.author}</dd>
                </div>
              </div>
              <div className="flex gap-3">
                <CalendarDays className="mt-0.5 size-3.5 text-muted-foreground" />
                <div>
                  <dt className="text-muted-foreground">Data de envio</dt>
                  <dd className="mt-1 font-medium">
                    {new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium" }).format(
                      new Date(document.uploadedAt),
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </section>
          <p className="px-2 text-[11px] leading-5 text-muted-foreground">
            Visualizador de demonstração: documentos de exemplo usam prévias geradas. PDFs enviados
            nesta sessão abrem no visualizador nativo do navegador.
          </p>
        </aside>
      </div>
    </div>
  );
}
