import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Highlighter, Minus, Plus, RotateCcw } from "lucide-react";
import type { KnowledgeDocument } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const pageTitles = [
  "Executive overview",
  "Context and objectives",
  "Research foundations",
  "Audience and needs",
  "Strategic framework",
  "Product priorities",
  "Experience principles",
  "Delivery plan",
  "Operating model",
  "Risks and dependencies",
  "Measurement framework",
  "Quality and evidence",
];

function pageCopy(document: KnowledgeDocument, page: number) {
  if (document.id === "doc-strategy" && page === 6)
    return {
      title: "Product priorities",
      paragraphs: [
        "Our Q3 strategy focuses on three connected priorities: trustworthy answers, frictionless knowledge capture, and team-ready collaboration.",
        "Each priority reinforces the others. Reliable citations create confidence, thoughtful capture expands useful context, and collaboration turns individual findings into shared organizational knowledge.",
      ],
      highlight:
        "trustworthy answers, frictionless knowledge capture, and team-ready collaboration.",
    };
  if (document.id === "doc-strategy" && page === 12)
    return {
      title: "Quality and evidence",
      paragraphs: [
        "Every generated answer should provide direct, page-level evidence. Citation coverage and answer usefulness are our primary quality measures.",
        "A response is complete only when a reader can inspect the supporting passage, understand its surrounding context, and move back to their original question without friction.",
      ],
      highlight: "Citation coverage and answer usefulness are our primary quality measures.",
    };
  if (document.id === "doc-agreement" && page === 8)
    return {
      title: "Term and renewal",
      paragraphs: [
        "This Agreement automatically renews for successive twelve (12) month terms unless either party provides written notice at least sixty (60) days prior to renewal.",
        "Any change to commercial terms must be agreed in writing by authorized representatives of both parties before the next renewal period begins.",
      ],
      highlight: "successive twelve (12) month terms",
    };
  const title = pageTitles[(page - 1) % pageTitles.length] ?? "Document notes";
  return {
    title,
    paragraphs: [
      document.summary,
      `This section explores ${title.toLowerCase()} in the context of ${document.collectionName}. It brings together the key findings, decisions, and supporting details from the source material so teams can work from a shared understanding.`,
      "The source excerpt is preserved for inspection, allowing readers to verify the assistant's response against the original document rather than relying on generated text alone.",
    ],
  };
}

export function DocumentViewer({
  document,
  initialPage,
  highlight = false,
}: {
  document: KnowledgeDocument;
  initialPage: number;
  highlight: boolean | undefined;
}) {
  const [page, setPage] = useState(Math.min(initialPage, document.pages));
  const [zoom, setZoom] = useState(90);
  useEffect(() => setPage(Math.min(initialPage, document.pages)), [initialPage, document.pages]);
  const copy = pageCopy(document, page);

  const changePage = (next: number) => setPage(Math.max(1, Math.min(document.pages, next)));

  return (
    <section className="flex min-h-[650px] min-w-0 flex-1 flex-col overflow-hidden rounded-lg border bg-secondary/30">
      <div className="flex min-h-12 flex-wrap items-center gap-2 border-b bg-card px-3 py-2">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => changePage(page - 1)}
          >
            <ChevronLeft />
          </Button>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Input
              aria-label="Current page"
              value={page}
              onChange={(event) => changePage(Number(event.target.value) || 1)}
              className="h-7 w-12 px-1 text-center text-xs"
            />
            <span>of {document.pages}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label="Next page"
            disabled={page >= document.pages}
            onClick={() => changePage(page + 1)}
          >
            <ChevronRight />
          </Button>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label="Zoom out"
            disabled={zoom <= 60}
            onClick={() => setZoom((value) => value - 10)}
          >
            <Minus />
          </Button>
          <span className="w-10 text-center text-[11px] text-muted-foreground">{zoom}%</span>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label="Zoom in"
            disabled={zoom >= 140}
            onClick={() => setZoom((value) => value + 10)}
          >
            <Plus />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label="Reset zoom"
            onClick={() => setZoom(90)}
          >
            <RotateCcw />
          </Button>
        </div>
      </div>
      {highlight && (
        <div className="flex items-center gap-2 border-b bg-warning/8 px-4 py-2 text-[11px] text-warning">
          <Highlighter className="size-3.5" />
          Source passage highlighted on page {page}
        </div>
      )}
      <div className="flex-1 overflow-auto p-4 sm:p-7">
        {document.fileUrl && document.fileType === "PDF" ? (
          <iframe
            title={`${document.name} preview`}
            src={`${document.fileUrl}#page=${page}&zoom=${zoom}`}
            className="h-full min-h-[620px] w-full rounded-md border bg-card"
          />
        ) : (
          <article
            className="document-sheet mx-auto min-h-[780px] max-w-full rounded-sm p-8 text-card-foreground sm:p-12"
            style={{
              width: `${Math.round(7.2 * zoom)}px`,
              fontSize: `${Math.max(12, (14 * zoom) / 100)}px`,
            }}
          >
            <div className="flex items-center justify-between border-b pb-5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              <span>DelMind / {document.collectionName}</span>
              <span>Confidential</span>
            </div>
            <p className="mt-12 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
              {document.name}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em]">
              {copy.title}
            </h2>
            <div className="mt-8 space-y-6 leading-8 text-foreground/75">
              {copy.paragraphs.map((paragraph, index) => {
                if (highlight && copy.highlight && paragraph.includes(copy.highlight)) {
                  const [before, after] = paragraph.split(copy.highlight);
                  return (
                    <p key={index}>
                      {before}
                      <mark className="rounded-sm bg-source-highlight px-1 py-0.5 text-foreground">
                        {copy.highlight}
                      </mark>
                      {after}
                    </p>
                  );
                }
                return <p key={index}>{paragraph}</p>;
              })}
            </div>
            <div className="mt-12 border-l-2 border-primary bg-primary/5 p-5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                Key takeaway
              </p>
              <p className="mt-2 text-sm leading-7 text-foreground/75">
                Source-grounded workflows help teams move faster while keeping every conclusion open
                to inspection.
              </p>
            </div>
            <div className="mt-16 flex items-center justify-between border-t pt-4 text-[10px] text-muted-foreground">
              <span>Northstar workspace</span>
              <span>Page {page}</span>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
