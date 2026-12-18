import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  ArrowUp,
  Bot,
  Check,
  ChevronDown,
  FileText,
  History,
  LoaderCircle,
  MessageSquareText,
  PanelRight,
  Plus,
  Quote,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";
import type { Citation, ChatMessage, Conversation, KnowledgeDocument } from "@/types";
import { chatService } from "@/services/chat-service";
import { isDemoMode } from "@/services/config";
import { errorMessage } from "@/services/api/client";
import {
  conversationQueryOptions,
  conversationsQueryOptions,
  documentsQueryOptions,
} from "@/lib/queries";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const suggestions = [
  "Quais são as prioridades do meu produto no Q3?",
  "Quando o contrato da Northstar é renovado?",
  "O que é mais importante para compradores corporativos?",
];

function SourcePanel({
  citation,
  onClose,
}: {
  citation: Citation | undefined;
  onClose?: () => void;
}) {
  if (!citation)
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
        <Quote className="size-6 text-muted-foreground/50" />
        <p className="mt-3 text-xs font-medium">Nenhuma fonte selecionada</p>
        <p className="mt-1.5 text-[11px] leading-5 text-muted-foreground">
          Escolha uma citação para inspecionar seu contexto original.
        </p>
      </div>
    );
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div>
          <p className="text-xs font-semibold">Inspetor de fontes</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Evidências desta resposta</p>
        </div>
        {onClose && (
          <Button variant="ghost" size="sm" onClick={onClose}>
            Fechar
          </Button>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="rounded-lg border bg-secondary/30 p-4">
          <div className="flex items-start gap-2.5">
            <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-medium leading-5">{citation.documentName}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">Página {citation.page}</p>
            </div>
          </div>
          <blockquote className="mt-4 border-l-2 border-primary/60 pl-3 text-xs leading-6 text-muted-foreground">
            “{citation.excerpt}”
          </blockquote>
        </div>
        <div className="mt-4 rounded-md bg-primary/7 p-3 text-[11px] leading-5 text-muted-foreground">
          <span className="font-medium text-foreground">Por que esta fonte?</span>
          <br />
          Ela fundamenta diretamente a afirmação selecionada na resposta do assistente.
        </div>
      </div>
      <div className="border-t p-4">
        <Button asChild className="w-full">
          <Link
            to="/documents/$documentId"
            params={{ documentId: citation.documentId }}
            search={{ page: citation.page, highlight: true }}
          >
            <FileText />
            Abrir página {citation.page}
          </Link>
        </Button>
      </div>
    </div>
  );
}

function AssistantMessage({
  message,
  selectedCitation,
  onCitation,
}: {
  message: ChatMessage;
  selectedCitation: Citation | undefined;
  onCitation: (citation: Citation) => void;
}) {
  return (
    <div className="flex gap-3">
      <div className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
        <Sparkles className="size-3.5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="text-xs font-semibold">DelMind</span>
          <span className="text-[10px] text-muted-foreground">
            Resposta fundamentada nas suas fontes
          </span>
        </div>
        <div className="markdown-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
        </div>
        {message.citations && message.citations.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {message.citations.map((citation, index) => (
              <button
                key={citation.id}
                onClick={() => onCitation(citation)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary",
                  selectedCitation?.id === citation.id &&
                    "border-primary/40 bg-primary/8 text-primary",
                )}
              >
                <span className="grid size-4 place-items-center rounded bg-secondary text-[9px] font-semibold">
                  {index + 1}
                </span>
                <span className="max-w-40 truncate">{citation.documentName}</span>
                <span>· p. {citation.page}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ConversationList({
  conversations,
  activeId,
  onSelect,
  onNew,
}: {
  conversations: Conversation[];
  activeId: string;
  onSelect: (id: string) => void;
  onNew: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="p-3">
        <Button variant="outline" className="w-full justify-start" onClick={onNew}>
          <Plus />
          Nova conversa
        </Button>
      </div>
      <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        Recentes
      </div>
      <div className="flex-1 space-y-1 overflow-y-auto px-2 pb-3">
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            onClick={() => onSelect(conversation.id)}
            className={cn(
              "w-full rounded-md px-3 py-2.5 text-left transition-colors hover:bg-accent",
              activeId === conversation.id && "bg-accent",
            )}
          >
            <span className="block truncate text-xs font-medium">{conversation.title}</span>
            <span className="mt-1 block truncate text-[10px] text-muted-foreground">
              {conversation.messages.length}{" "}
              {conversation.messages.length === 1 ? "mensagem" : "mensagens"} ·{" "}
              {conversation.documentIds.length}{" "}
              {conversation.documentIds.length === 1 ? "fonte" : "fontes"}
            </span>
          </button>
        ))}
      </div>
      <div className="border-t p-3">
        <Link
          to="/conversations"
          className="flex items-center gap-2 rounded-md px-2 py-2 text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <History className="size-3.5" />
          Ver todas as conversas
        </Link>
      </div>
    </div>
  );
}

export function ChatWorkspace({
  activeConversationId,
  focusedDocumentId,
  onSelectConversation,
}: {
  activeConversationId: string;
  focusedDocumentId: string | undefined;
  onSelectConversation: (id?: string) => void;
}) {
  const queryClient = useQueryClient();
  const { data: conversations } = useSuspenseQuery(conversationsQueryOptions);
  const { data: documents } = useSuspenseQuery(documentsQueryOptions);
  const { data: conversation } = useSuspenseQuery(conversationQueryOptions(activeConversationId));
  const [input, setInput] = useState("");
  const [pendingQuestion, setPendingQuestion] = useState("");
  const [selectedCitation, setSelectedCitation] = useState<Citation | undefined>();
  const [sourceOpen, setSourceOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [selectedDocumentIds, setSelectedDocumentIds] = useState<string[]>(
    focusedDocumentId ? [focusedDocumentId] : (conversation?.documentIds ?? []),
  );
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedDocumentIds(
      focusedDocumentId ? [focusedDocumentId] : (conversation?.documentIds ?? []),
    );
    setSelectedCitation(undefined);
  }, [activeConversationId, focusedDocumentId, conversation?.documentIds]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [conversation?.messages.length, pendingQuestion]);

  const latestCitations = useMemo(
    () =>
      conversation?.messages.filter((message) => message.role === "assistant").at(-1)?.citations ??
      [],
    [conversation],
  );
  const activeCitation = selectedCitation ?? latestCitations[0];
  const completedDocuments = documents.filter((document) => document.status === "completed");

  const createConversation = useMutation({
    mutationFn: chatService.create,
    onSuccess: async (next) => {
      await queryClient.invalidateQueries({ queryKey: ["conversations"] });
      onSelectConversation(next.id);
    },
  });
  const send = useMutation({
    mutationFn: chatService.sendMessage,
    onSuccess: async () => {
      setPendingQuestion("");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["conversations"] }),
        queryClient.invalidateQueries({ queryKey: ["conversations", activeConversationId] }),
      ]);
    },
    onError: () => {
      setPendingQuestion("");
      toast.error("O assistente de demonstração não conseguiu responder. Tente novamente.");
    },
  });

  const sendQuestion = (question: string) => {
    const content = question.trim();
    if (!content || !activeConversationId || send.isPending) return;
    if (selectedDocumentIds.length === 0) {
      toast.error("Selecione pelo menos um documento processado");
      return;
    }
    setInput("");
    setPendingQuestion(content);
    send.mutate({
      conversationId: activeConversationId,
      content,
      documentIds: selectedDocumentIds,
    });
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    sendQuestion(input);
  };
  const onComposerKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendQuestion(input);
    }
  };
  const toggleDocument = (document: KnowledgeDocument) =>
    setSelectedDocumentIds((current) =>
      current.includes(document.id)
        ? current.filter((id) => id !== document.id)
        : [...current, document.id],
    );

  return (
    <div className="flex h-[calc(100svh-4rem)] min-h-[620px] overflow-hidden bg-background">
      <aside className="hidden w-56 shrink-0 border-r bg-card lg:block">
        <ConversationList
          conversations={conversations}
          activeId={activeConversationId}
          onSelect={(id) => onSelectConversation(id)}
          onNew={() => createConversation.mutate()}
        />
      </aside>
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-14 items-center gap-2 border-b bg-card px-3 py-2 sm:px-4">
          <Button
            variant="ghost"
            size="icon"
            className="size-8 lg:hidden"
            aria-label="Abrir histórico de conversas"
            onClick={() => setHistoryOpen(true)}
          >
            <History />
          </Button>
          <div className="min-w-0">
            <h1 className="truncate text-xs font-semibold">
              {conversation?.title ?? "Nova conversa"}
            </h1>
            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-success" />
              Assistente de demonstração · Respostas de exemplo
            </p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 text-xs">
                  <FileText />
                  {selectedDocumentIds.length}{" "}
                  {selectedDocumentIds.length === 1 ? "fonte" : "fontes"}
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>Responder com base em</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {completedDocuments.map((document) => (
                  <DropdownMenuCheckboxItem
                    key={document.id}
                    checked={selectedDocumentIds.includes(document.id)}
                    onCheckedChange={() => toggleDocument(document)}
                  >
                    <span className="truncate">{document.name}</span>
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 xl:hidden"
              aria-label="Inspecionar fontes"
              onClick={() => setSourceOpen(true)}
            >
              <PanelRight />
            </Button>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl px-4 py-7 sm:px-7">
            {!conversation?.messages.length && !pendingQuestion ? (
              <div className="flex min-h-[430px] flex-col items-center justify-center text-center">
                <div className="grid size-12 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                  <Sparkles className="size-5" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.035em]">
                  Pergunte qualquer coisa aos seus documentos
                </h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                  Receba uma resposta objetiva com evidências que você pode inspecionar, até a
                  página exata.
                </p>
                <div className="mt-7 grid w-full gap-2 sm:grid-cols-3">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => sendQuestion(suggestion)}
                      className="rounded-lg border bg-card p-3 text-left text-xs leading-5 text-muted-foreground transition-colors hover:border-primary/35 hover:text-foreground"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {conversation?.messages.map((message) =>
                  message.role === "user" ? (
                    <div key={message.id} className="flex justify-end">
                      <div className="max-w-[85%] rounded-lg rounded-br-sm bg-primary px-4 py-3 text-sm leading-6 text-primary-foreground">
                        {message.content}
                      </div>
                    </div>
                  ) : (
                    <AssistantMessage
                      key={message.id}
                      message={message}
                      selectedCitation={activeCitation}
                      onCitation={setSelectedCitation}
                    />
                  ),
                )}
                {pendingQuestion && (
                  <>
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-lg rounded-br-sm bg-primary px-4 py-3 text-sm leading-6 text-primary-foreground">
                        {pendingQuestion}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
                        <Sparkles className="size-3.5" />
                      </div>
                      <div className="flex items-center gap-2 rounded-md text-xs text-muted-foreground">
                        <LoaderCircle className="size-4 animate-spin text-primary" />
                        Lendo {selectedDocumentIds.length}{" "}
                        {selectedDocumentIds.length === 1 ? "fonte" : "fontes"}...
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
        <div className="shrink-0 border-t bg-card px-4 pb-3 pt-3 sm:px-6">
          <form onSubmit={submit} className="mx-auto max-w-3xl">
            <div className="rounded-lg border bg-background shadow-[0_4px_24px_color-mix(in_oklab,var(--background)_35%,transparent)] focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/10">
              <Textarea
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onComposerKeyDown}
                aria-label="Mensagem para o DelMind"
                placeholder="Faça uma pergunta sobre seus documentos..."
                className="max-h-32 min-h-14 resize-none border-0 bg-transparent px-4 py-3 text-sm shadow-none focus-visible:ring-0"
              />
              <div className="flex items-center justify-between px-3 pb-2">
                <span className="hidden text-[10px] text-muted-foreground sm:block">
                  Enter para enviar · Shift + Enter para quebrar linha
                </span>
                <span className="text-[10px] text-muted-foreground sm:hidden">
                  {selectedDocumentIds.length}{" "}
                  {selectedDocumentIds.length === 1 ? "fonte selecionada" : "fontes selecionadas"}
                </span>
                <Button
                  type="submit"
                  size="icon"
                  className="size-8"
                  aria-label="Enviar mensagem"
                  disabled={!input.trim() || send.isPending}
                >
                  {send.isPending ? <LoaderCircle className="animate-spin" /> : <ArrowUp />}
                </Button>
              </div>
            </div>
            <p className="mt-2 text-center text-[10px] text-muted-foreground">
              As respostas da demonstração são geradas a partir de conteúdo de exemplo, não de um
              modelo de IA ativo. Verifique as informações importantes.
            </p>
          </form>
        </div>
      </main>
      <aside className="hidden w-72 shrink-0 border-l bg-card xl:block">
        <SourcePanel citation={activeCitation} />
      </aside>
      <Sheet open={sourceOpen} onOpenChange={setSourceOpen}>
        <SheetContent className="w-80 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Inspetor de fontes</SheetTitle>
            <SheetDescription>Inspecione as evidências usadas nesta resposta.</SheetDescription>
          </SheetHeader>
          <SourcePanel citation={activeCitation} />
        </SheetContent>
      </Sheet>
      <Sheet open={historyOpen} onOpenChange={setHistoryOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Histórico de conversas</SheetTitle>
            <SheetDescription>Escolha uma conversa.</SheetDescription>
          </SheetHeader>
          <ConversationList
            conversations={conversations}
            activeId={activeConversationId}
            onSelect={(id) => {
              onSelectConversation(id);
              setHistoryOpen(false);
            }}
            onNew={() => {
              createConversation.mutate();
              setHistoryOpen(false);
            }}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
