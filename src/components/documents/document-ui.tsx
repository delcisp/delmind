import {
  AlertCircle,
  Check,
  Clock3,
  FileText,
  FileType2,
  LoaderCircle,
  SearchX,
} from "lucide-react";
import type { DocumentStatus, DocumentType } from "@/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const statusConfig = {
  completed: {
    label: "Completed",
    icon: Check,
    className: "border-success/20 bg-success/10 text-success",
  },
  processing: {
    label: "Processing",
    icon: LoaderCircle,
    className: "border-warning/20 bg-warning/10 text-warning",
  },
  pending: {
    label: "Pending",
    icon: Clock3,
    className: "border-border bg-secondary/70 text-muted-foreground",
  },
  failed: {
    label: "Failed",
    icon: AlertCircle,
    className: "border-destructive/20 bg-destructive/10 text-destructive",
  },
};

export function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  const config = statusConfig[status];
  const Icon = config.icon;
  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium", config.className)}
    >
      <Icon className={cn("size-3", status === "processing" && "animate-spin")} />
      {config.label}
    </Badge>
  );
}

export function DocumentTypeBadge({ type, className }: { type: DocumentType; className?: string }) {
  const Icon = type === "PDF" ? FileText : FileType2;
  return (
    <div
      className={cn(
        "flex h-10 w-9 shrink-0 flex-col items-center justify-center rounded-md border",
        type === "PDF" && "border-document-pdf/20 bg-document-pdf/10 text-document-pdf",
        type === "DOCX" && "border-document-docx/20 bg-document-docx/10 text-document-docx",
        type === "TXT" && "border-document-txt/20 bg-document-txt/10 text-document-txt",
        className,
      )}
    >
      <Icon className="size-4" />
      <span className="mt-0.5 text-[8px] font-bold tracking-wide">{type}</span>
    </div>
  );
}

export function EmptyDocuments({
  filtered = false,
  onClear,
}: {
  filtered?: boolean;
  onClear?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
      <div className="grid size-12 place-items-center rounded-xl border bg-secondary/60 text-muted-foreground">
        <SearchX className="size-5" />
      </div>
      <h3 className="mt-4 font-display text-base font-semibold">
        {filtered ? "No documents match" : "Your library is ready"}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm leading-6 text-muted-foreground">
        {filtered
          ? "Try a different search or clear the filters to see more documents."
          : "Upload a PDF, DOCX, or TXT file to start building your knowledge base."}
      </p>
      {filtered && onClear && (
        <Button variant="outline" size="sm" className="mt-5" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
