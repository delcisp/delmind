import { Download, Eye, MessageSquareText, MoreHorizontal, RotateCcw, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { KnowledgeDocument } from "@/types";
import { documentService } from "@/services/document-service";
import {
  DocumentStatusBadge,
  DocumentTypeBadge,
  EmptyDocuments,
} from "@/components/documents/document-ui";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function downloadDocument(document: KnowledgeDocument) {
  const url =
    document.fileUrl ??
    URL.createObjectURL(
      new Blob(
        [`${document.name}\n\n${document.summary}\n\nDemo document exported from DelMind.`],
        { type: "text/plain" },
      ),
    );
  const anchor = window.document.createElement("a");
  anchor.href = url;
  anchor.download = document.fileUrl ? document.name : `${document.name}.summary.txt`;
  anchor.click();
  if (!document.fileUrl) URL.revokeObjectURL(url);
}

function DocumentActions({ document }: { document: KnowledgeDocument }) {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["documents"] });
  const remove = useMutation({
    mutationFn: documentService.remove,
    onSuccess: async () => {
      await refresh();
      toast.success("Document removed from this demo");
    },
  });
  const retry = useMutation({
    mutationFn: documentService.retry,
    onSuccess: async () => {
      await refresh();
      toast.success("Processing restarted");
    },
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground"
          aria-label={`Actions for ${document.name}`}
        >
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem asChild>
          <Link to="/documents/$documentId" params={{ documentId: document.id }}>
            <Eye />
            View document
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/assistant" search={{ document: document.id }}>
            <MessageSquareText />
            Ask DelMind
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => downloadDocument(document)}>
          <Download />
          Download
        </DropdownMenuItem>
        {document.status === "failed" && (
          <DropdownMenuItem onClick={() => retry.mutate(document.id)}>
            <RotateCcw />
            Retry processing
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onClick={() => remove.mutate(document.id)}
        >
          <Trash2 />
          Remove
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DocumentList({
  documents,
  view,
  filtered,
  onClear,
}: {
  documents: KnowledgeDocument[];
  view: "list" | "grid";
  filtered: boolean;
  onClear: () => void;
}) {
  if (documents.length === 0) return <EmptyDocuments filtered={filtered} onClear={onClear} />;

  if (view === "grid") {
    return (
      <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
        {documents.map((document) => (
          <article
            key={document.id}
            className="group rounded-lg border bg-card p-4 transition-colors hover:border-primary/30"
          >
            <div className="flex items-start gap-3">
              <DocumentTypeBadge type={document.fileType} />
              <div className="min-w-0 flex-1">
                <Link
                  to="/documents/$documentId"
                  params={{ documentId: document.id }}
                  className="line-clamp-2 text-sm font-medium leading-5 hover:text-primary"
                >
                  {document.name}
                </Link>
                <p className="mt-1 text-xs text-muted-foreground">
                  {document.size} · {document.pages} pages
                </p>
              </div>
              <DocumentActions document={document} />
            </div>
            <p className="mt-4 line-clamp-2 min-h-10 text-xs leading-5 text-muted-foreground">
              {document.summary}
            </p>
            <div className="mt-4 flex items-center justify-between border-t pt-3">
              <DocumentStatusBadge status={document.status} />
              <span className="text-[11px] text-muted-foreground">
                {formatDate(document.uploadedAt)}
              </span>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary/25 hover:bg-secondary/25">
            <TableHead className="min-w-72 pl-5 text-[11px]">Name</TableHead>
            <TableHead className="text-[11px]">Status</TableHead>
            <TableHead className="text-[11px]">Collection</TableHead>
            <TableHead className="text-[11px]">Size</TableHead>
            <TableHead className="text-[11px]">Uploaded</TableHead>
            <TableHead className="w-12">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((document) => (
            <TableRow key={document.id} className="group">
              <TableCell className="py-3 pl-5">
                <div className="flex items-center gap-3">
                  <DocumentTypeBadge type={document.fileType} />
                  <div className="min-w-0">
                    <Link
                      to="/documents/$documentId"
                      params={{ documentId: document.id }}
                      className="block truncate text-[13px] font-medium group-hover:text-primary"
                    >
                      {document.name}
                    </Link>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      {document.pages} pages · {document.fileType}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <DocumentStatusBadge status={document.status} />
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">
                {document.collectionName}
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">{document.size}</TableCell>
              <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                {formatDate(document.uploadedAt)}
              </TableCell>
              <TableCell>
                <DocumentActions document={document} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
