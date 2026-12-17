import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import {
  conversationQueryOptions,
  conversationsQueryOptions,
  documentsQueryOptions,
} from "@/lib/queries";
import { pageHead } from "@/lib/metadata";
import { ChatWorkspace } from "@/components/chat/chat-workspace";
import { RouteError } from "@/components/shared/route-error";

export const Route = createFileRoute("/assistant")({
  validateSearch: z.object({
    conversation: z.string().optional(),
    document: z.string().optional(),
  }),
  loaderDeps: ({ search }) => ({ conversation: search.conversation }),
  loader: async ({ context, deps }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(conversationsQueryOptions),
      context.queryClient.ensureQueryData(documentsQueryOptions),
    ]);
    if (deps.conversation)
      await context.queryClient.ensureQueryData(conversationQueryOptions(deps.conversation));
  },
  head: () =>
    pageHead(
      "Assistente de IA | DelMind",
      "Faça perguntas sobre seus documentos e inspecione respostas com citações das fontes página por página.",
    ),
  component: AssistantPage,
  errorComponent: RouteError,
});

function AssistantPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <ChatWorkspace
      activeConversationId={search.conversation ?? "conv-strategy"}
      focusedDocumentId={search.document}
      onSelectConversation={(conversation) =>
        navigate({ to: ".", search: { conversation, document: search.document } })
      }
    />
  );
}
