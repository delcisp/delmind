import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Highlighter, Minus, Plus, RotateCcw } from "lucide-react";
import type { KnowledgeDocument } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const pageTitles = [
  "Visão geral executiva",
  "Contexto e objetivos",
  "Fundamentos da pesquisa",
  "Público e necessidades",
  "Estrutura estratégica",
  "Prioridades de produto",
  "Princípios da experiência",
  "Plano de entrega",
  "Modelo operacional",
  "Riscos e dependências",
  "Estrutura de métricas",
  "Qualidade e evidências",
];

function pageCopy(document: KnowledgeDocument, page: number) {
  if (document.id === "doc-strategy" && page === 6)
    return {
      title: "Prioridades de produto",
      paragraphs: [
        "Nossa estratégia do Q3 concentra-se em três prioridades conectadas: respostas confiáveis, captura de conhecimento sem atrito e colaboração pronta para equipes.",
        "Cada prioridade fortalece as demais. Citações confiáveis geram confiança, uma captura bem planejada amplia o contexto útil e a colaboração transforma descobertas individuais em conhecimento organizacional compartilhado.",
      ],
      highlight:
        "respostas confiáveis, captura de conhecimento sem atrito e colaboração pronta para equipes.",
    };
  if (document.id === "doc-strategy" && page === 12)
    return {
      title: "Qualidade e evidências",
      paragraphs: [
        "Toda resposta gerada deve fornecer evidências diretas, página por página. A cobertura de citações e a utilidade das respostas são nossas principais medidas de qualidade.",
        "Uma resposta só está completa quando o leitor pode inspecionar o trecho que a fundamenta, entender o contexto ao redor e voltar à pergunta original sem atrito.",
      ],
      highlight:
        "A cobertura de citações e a utilidade das respostas são nossas principais medidas de qualidade.",
    };
  if (document.id === "doc-agreement" && page === 8)
    return {
      title: "Prazo e renovação",
      paragraphs: [
        "Este Contrato é renovado automaticamente por períodos sucessivos de doze (12) meses, salvo se uma das partes apresentar aviso por escrito com pelo menos sessenta (60) dias de antecedência da renovação.",
        "Qualquer alteração nas condições comerciais deve ser acordada por escrito por representantes autorizados de ambas as partes antes do início do próximo período de renovação.",
      ],
      highlight: "períodos sucessivos de doze (12) meses",
    };
  const title = pageTitles[(page - 1) % pageTitles.length] ?? "Notas do documento";
  return {
    title,
    paragraphs: [
      document.summary,
      `Esta seção explora ${title.toLowerCase()} no contexto de ${document.collectionName}. Reúne as principais descobertas, decisões e detalhes de apoio do material original para que as equipes trabalhem com um entendimento compartilhado.`,
      "O trecho original é preservado para inspeção, permitindo que os leitores confiram a resposta do assistente no documento de origem em vez de confiar apenas no texto gerado.",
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
            aria-label="Página anterior"
            disabled={page <= 1}
            onClick={() => changePage(page - 1)}
          >
            <ChevronLeft />
          </Button>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Input
              aria-label="Página atual"
              value={page}
              onChange={(event) => changePage(Number(event.target.value) || 1)}
              className="h-7 w-12 px-1 text-center text-xs"
            />
            <span>de {document.pages}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label="Próxima página"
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
            aria-label="Reduzir zoom"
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
            aria-label="Aumentar zoom"
            disabled={zoom >= 140}
            onClick={() => setZoom((value) => value + 10)}
          >
            <Plus />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            aria-label="Redefinir zoom"
            onClick={() => setZoom(90)}
          >
            <RotateCcw />
          </Button>
        </div>
      </div>
      {highlight && (
        <div className="flex items-center gap-2 border-b bg-warning/8 px-4 py-2 text-[11px] text-warning">
          <Highlighter className="size-3.5" />
          Trecho da fonte destacado na página {page}
        </div>
      )}
      <div className="flex-1 overflow-auto p-4 sm:p-7">
        {document.fileUrl && document.fileType === "PDF" ? (
          <iframe
            title={`Visualização de ${document.name}`}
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
              <span>Confidencial</span>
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
                Principal conclusão
              </p>
              <p className="mt-2 text-sm leading-7 text-foreground/75">
                Fluxos baseados em fontes ajudam as equipes a avançar mais rápido, mantendo cada
                conclusão aberta à inspeção.
              </p>
            </div>
            <div className="mt-16 flex items-center justify-between border-t pt-4 text-[10px] text-muted-foreground">
              <span>Espaço Northstar</span>
              <span>Página {page}</span>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
