import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, FileText, MessageSquareText, Plus, Search, Trash2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { conversationsQueryOptions } from "@/lib/queries";
import { chatService } from "@/services/chat-service";
import { isDemoMode } from "@/services/config";
import { errorMessage } from "@/services/api/client";
import { pageHead } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/page-header";
import { RouteError } from "@/components/shared/route-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/conversations")({
  validateSearch: z.object({ q: z.string().optional() }),
  loader: ({ context }) => context.queryClient.ensureQueryData(conversationsQueryOptions),
  head: () =>
    pageHead(
      "Histórico de conversas | DelMind",
      "Retome perguntas, respostas e fontes citadas dos seus documentos.",
    ),
  component: ConversationHistory,
  errorComponent: RouteError,
});

function ConversationHistory() {
  const { data: conversations } = useSuspenseQuery(conversationsQueryOptions);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: chatService.create,
    onSuccess: async (conversation) => {
      await queryClient.invalidateQueries({ queryKey: ["conversations"] });
      navigate({ to: "/assistant", search: { conversation: conversation.id } });
    },
  });
  const remove = useMutation({
    mutationFn: chatService.remove,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["conversations"] });
      toast.success("Conversa removida desta demonstração");
    },
  });
  const filtered = conversations.filter((conversation) =>
    conversation.title.toLowerCase().includes((search.q ?? "").toLowerCase()),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8 lg:py-8">
      <PageHeader
        title="Histórico de conversas"
        description="Revisite cada pergunta, resposta e fonte em um só lugar."
        actions={
          <Button onClick={() => create.mutate()}>
            <Plus />
            Nova conversa
          </Button>
        }
      />
      <div className="relative mt-7 max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search.q ?? ""}
          onChange={(event) =>
            navigate({ to: ".", search: { q: event.target.value || undefined }, replace: true })
          }
          placeholder="Pesquisar conversas..."
          aria-label="Pesquisar conversas"
          className="pl-9"
        />
      </div>
      <section className="mt-5 overflow-hidden rounded-lg border bg-card">
        <div className="border-b bg-secondary/20 px-5 py-3 text-[11px] text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "conversa" : "conversas"} nesta demonstração
        </div>
        {filtered.length ? (
          <div className="divide-y">
            {filtered.map((conversation) => {
              const lastMessage = conversation.messages.at(-1);
              return (
                <article
                  key={conversation.id}
                  className="group flex items-center gap-4 p-4 transition-colors hover:bg-secondary/20 sm:px-5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <MessageSquareText className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link
                      to="/assistant"
                      search={{ conversation: conversation.id }}
                      className="block truncate text-sm font-medium group-hover:text-primary"
                    >
                      {conversation.title}
                    </Link>
                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {lastMessage?.content ?? "Nenhuma mensagem ainda"}
                    </p>
                    <div className="mt-2 flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <FileText className="size-3" />
                        {conversation.documentIds.length}{" "}
                        {conversation.documentIds.length === 1 ? "fonte" : "fontes"}
                      </span>
                      <span>
                        {new Intl.DateTimeFormat("pt-BR", {
                          month: "short",
                          day: "numeric",
                        }).format(new Date(conversation.updatedAt))}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 text-muted-foreground"
                    aria-label={`Excluir ${conversation.title}`}
                    onClick={() => remove.mutate(conversation.id)}
                  >
                    <Trash2 />
                  </Button>
                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="hidden size-8 text-muted-foreground sm:inline-flex"
                  >
                    <Link
                      to="/assistant"
                      search={{ conversation: conversation.id }}
                      aria-label={`Abrir ${conversation.title}`}
                    >
                      <ArrowRight />
                    </Link>
                  </Button>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="p-16 text-center">
            <MessageSquareText className="mx-auto size-6 text-muted-foreground" />
            <p className="mt-3 text-sm font-medium">Nenhuma conversa encontrada</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Tente outra pesquisa ou inicie uma nova conversa.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
