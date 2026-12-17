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
      "My Documents | DelMind",
      "Upload, filter, process, and inspect every document in your DelMind knowledge base.",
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
        title="My Documents"
        description="Manage, organize, and prepare every file for intelligent search."
        actions={
          <Button onClick={() => setUploadOpen(true)}>
            <Plus />
            Upload document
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
          <span className="block text-sm font-medium">Drop files here, or click to browse</span>
          <span className="mt-1 block text-xs text-muted-foreground">
            PDF, DOCX and TXT · Up to 25 MB per file
          </span>
        </span>
        <span className="hidden text-xs font-medium text-primary sm:block">Choose files</span>
      </button>
      <section className="mt-5 overflow-hidden rounded-lg border bg-card">
        <div className="flex flex-col gap-3 border-b p-4 xl:flex-row xl:items-center">
          <div className="relative min-w-0 flex-1 xl:max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search.q ?? ""}
              onChange={(event) => updateSearch({ q: event.target.value || undefined })}
              placeholder="Search documents by name..."
              aria-label="Search documents"
              className="pl-9"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <Select
              value={search.type ?? "all"}
              onValueChange={(value) => updateSearch({ type: value === "all" ? undefined : value })}
            >
              <SelectTrigger className="sm:w-36" aria-label="Filter by file type">
                <SelectValue placeholder="All types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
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
              <SelectTrigger className="sm:w-40" aria-label="Filter by status">
                <SelectValue placeholder="All statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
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
                Clear filters
              </Button>
            )}
            <div className="flex rounded-md border bg-secondary/30 p-0.5">
              <Button
                variant={view === "list" ? "secondary" : "ghost"}
                size="icon"
                className="size-7"
                aria-label="List view"
                onClick={() => updateSearch({ view: "list" })}
              >
                <List />
              </Button>
              <Button
                variant={view === "grid" ? "secondary" : "ghost"}
                size="icon"
                className="size-7"
                aria-label="Grid view"
                onClick={() => updateSearch({ view: "grid" })}
              >
                <Grid2X2 />
              </Button>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-b bg-secondary/15 px-5 py-2.5 text-[11px] text-muted-foreground">
          <span>
            Showing{" "}
            <strong className="font-medium text-foreground">{filteredDocuments.length}</strong> of{" "}
            {documents.length} documents
          </span>
          <span>Demo library</span>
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
