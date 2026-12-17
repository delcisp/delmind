import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Grid2X2, List, Plus, Search, SlidersHorizontal, UploadCloud } from "lucide-react";
import { z } from "zod";
import { documentsQueryOptions } from "@/lib/queries";
import { pageHead } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/page-header";
import { RouteError } from "@/components/shared/route-error";
import { DocumentList } from "@/components/documents/document-list";
import { UploadDialog } from "@/components/documents/upload-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/documents")({
  validateSearch: z.object({
    q: z.string().optional(),
    type: z.string().optional(),
    status: z.string().optional(),
    collection: z.string().optional(),
    view: z.string().optional(),
  }),
  loaderDeps: ({ search }) => ({
    q: search.q,
    type: search.type,
    status: search.status,
    collection: search.collection,
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(documentsQueryOptions),
  head: () =>
    pageHead(
      "Meus documentos | DelMind",
      "Envie, filtre, processe e inspecione todos os documentos da sua base de conhecimento DelMind.",
    ),
  component: DocumentLibrary,
  errorComponent: RouteError,
});

function DocumentLibrary() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const { data: documents } = useSuspenseQuery(documentsQueryOptions);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const updateSearch = (patch: Record<string, string | undefined>) =>
    navigate({ to: ".", search: (previous) => ({ ...previous, ...patch }), replace: true });
  const view = search.view === "grid" ? "grid" : "list";
  const filteredDocuments = documents.filter((document) => {
    const matchesQuery = document.name.toLowerCase().includes((search.q ?? "").toLowerCase());
    const matchesType = !search.type || document.fileType === search.type;
    const matchesStatus = !search.status || document.status === search.status;
    const matchesCollection = !search.collection || document.collectionId === search.collection;
    return matchesQuery && matchesType && matchesStatus && matchesCollection;
  });
  const hasFilters = Boolean(search.q || search.type || search.status || search.collection);

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-7 sm:px-6 lg:px-8 lg:py-8">
      <PageHeader
        title="Meus documentos"
        description="Gerencie, organize e prepare cada arquivo para a busca inteligente."
        actions={
          <Button onClick={() => setUploadOpen(true)}>
            <Plus />
            Enviar documento
          </Button>
        }
      />
      <button
        onClick={() => setUploadOpen(true)}
        className="mt-7 flex w-full items-center gap-4 rounded-lg border border-dashed bg-secondary/20 p-4 text-left transition-colors hover:border-primary/50 hover:bg-primary/5"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-lg border bg-card text-primary">
          <UploadCloud className="size-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium">
            Arraste arquivos para cá ou clique para procurar
          </span>
          <span className="mt-1 block text-xs text-muted-foreground">
            PDF, DOCX e TXT · Até 25 MB por arquivo
          </span>
        </span>
        <span className="hidden text-xs font-medium text-primary sm:block">Escolher arquivos</span>
      </button>
      <section className="mt-5 overflow-hidden rounded-lg border bg-card">
        <div className="flex flex-col gap-3 border-b p-4 xl:flex-row xl:items-center">
          <div className="relative min-w-0 flex-1 xl:max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search.q ?? ""}
              onChange={(event) => updateSearch({ q: event.target.value || undefined })}
              placeholder="Pesquisar documentos por nome..."
              aria-label="Pesquisar documentos"
              className="pl-9"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <Select
              value={search.type ?? "all"}
              onValueChange={(value) => updateSearch({ type: value === "all" ? undefined : value })}
            >
              <SelectTrigger className="sm:w-36" aria-label="Filtrar por tipo de arquivo">
                <SelectValue placeholder="Todos os tipos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os tipos</SelectItem>
                <SelectItem value="PDF">PDF</SelectItem>
                <SelectItem value="DOCX">DOCX</SelectItem>
                <SelectItem value="TXT">TXT</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={search.status ?? "all"}
              onValueChange={(value) =>
                updateSearch({ status: value === "all" ? undefined : value })
              }
            >
              <SelectTrigger className="sm:w-40" aria-label="Filtrar por status">
                <SelectValue placeholder="Todos os status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os status</SelectItem>
                <SelectItem value="completed">Concluído</SelectItem>
                <SelectItem value="processing">Processando</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="failed">Falhou</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between gap-3 xl:ml-auto">
            {hasFilters && (
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground"
                onClick={() => navigate({ to: ".", search: { view } })}
              >
                <SlidersHorizontal />
                Limpar filtros
              </Button>
            )}
            <div className="flex rounded-md border bg-secondary/30 p-0.5">
              <Button
                variant={view === "list" ? "secondary" : "ghost"}
                size="icon"
                className="size-7"
                aria-label="Visualização em lista"
                onClick={() => updateSearch({ view: "list" })}
              >
                <List />
              </Button>
              <Button
                variant={view === "grid" ? "secondary" : "ghost"}
                size="icon"
                className="size-7"
                aria-label="Visualização em grade"
                onClick={() => updateSearch({ view: "grid" })}
              >
                <Grid2X2 />
              </Button>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-b bg-secondary/15 px-5 py-2.5 text-[11px] text-muted-foreground">
          <span>
            Mostrando{" "}
            <strong className="font-medium text-foreground">{filteredDocuments.length}</strong> of{" "}
            {documents.length} {documents.length === 1 ? "documento" : "documentos"}
          </span>
          <span>Biblioteca de demonstração</span>
        </div>
        <DocumentList
          documents={filteredDocuments}
          view={view}
          filtered={hasFilters}
          onClear={() => navigate({ to: ".", search: {} })}
        />
      </section>
      <UploadDialog open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  );
}
