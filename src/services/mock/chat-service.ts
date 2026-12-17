import { mockConversations } from "@/data/mock-data";
import type { ChatMessage, Conversation, SendMessageInput } from "@/types";

let conversations: Conversation[] = mockConversations.map((conversation) => ({
  ...conversation,
  messages: conversation.messages.map((message) => ({ ...message })),
}));

const wait = (milliseconds: number) => new Promise((resolve) => setTimeout(resolve, milliseconds));

export const mockChatService = {
  async list() {
    return conversations.map((conversation) => ({
      ...conversation,
      messages: [...conversation.messages],
    }));
  },
  async get(id: string) {
    return conversations.find((conversation) => conversation.id === id);
  },
  async create() {
    const conversation: Conversation = {
      id: `conv-${crypto.randomUUID()}`,
      title: "Nova conversa",
      updatedAt: new Date().toISOString(),
      documentIds: ["doc-strategy", "doc-atlas", "doc-market"],
      messages: [],
    };
    conversations = [conversation, ...conversations];
    return conversation;
  },
  async remove(id: string) {
    conversations = conversations.filter((conversation) => conversation.id !== id);
  },
  async sendMessage({ conversationId, content, documentIds }: SendMessageInput) {
    await wait(1100);
    const conversation = conversations.find((item) => item.id === conversationId);
    if (!conversation) throw new Error("Conversa não encontrada");

    const isRenewalQuestion = /renew|termination|northstar|agreement|renova|rescisi|contrato/i.test(
      content,
    );
    const isResearchQuestion =
      /research|customer|enterprise|buyer|pesquisa|cliente|empresa|corporativ|comprador/i.test(
        content,
      );
    const answer: ChatMessage = isRenewalQuestion
      ? {
          id: `msg-${crypto.randomUUID()}`,
          role: "assistant",
          content:
            "O contrato da Northstar é renovado automaticamente por **períodos sucessivos de 12 meses**. Qualquer uma das partes deve avisar por escrito com pelo menos **60 dias de antecedência do fim do período vigente**.\n\nO contrato também prevê 30 dias para corrigir violações relevantes. Revise as cláusulas citadas antes de tomar uma decisão contratual.",
          createdAt: new Date().toISOString(),
          citations: [
            {
              id: `cite-${crypto.randomUUID()}`,
              documentId: "doc-agreement",
              documentName: "Contrato de Fornecedor — Northstar.pdf",
              page: 8,
              excerpt:
                "Este Contrato é renovado automaticamente por períodos sucessivos de doze (12) meses, salvo se uma das partes apresentar aviso por escrito com pelo menos sessenta (60) dias de antecedência da renovação.",
            },
            {
              id: `cite-${crypto.randomUUID()}`,
              documentId: "doc-agreement",
              documentName: "Contrato de Fornecedor — Northstar.pdf",
              page: 14,
              excerpt:
                "Uma violação relevante pode ser corrigida em até trinta (30) dias após o aviso por escrito, antes que a rescisão entre em vigor.",
            },
          ],
        }
      : isResearchQuestion
        ? {
            id: `msg-${crypto.randomUUID()}`,
            role: "assistant",
            content:
              "Nas pesquisas, compradores corporativos priorizam consistentemente **três aspectos**:\n\n- **Verificabilidade:** as respostas devem levar a trechos das fontes que possam ser inspecionados.\n- **Controle:** as equipes precisam de permissões claras para documentos e políticas de retenção.\n- **Compatibilidade:** o produto deve apoiar os fluxos de trabalho existentes, não substituí-los.\n\nA análise de mercado indica que uma recuperação confiável de informações está se tornando uma expectativa básica, não um diferencial.",
            createdAt: new Date().toISOString(),
            citations: [
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-interviews",
                documentName: "Notas de Entrevistas Corporativas.txt",
                page: 3,
                excerpt:
                  "Os participantes repetidamente descreveram citações e inspeção de fontes como pré-requisitos para usar respostas geradas no trabalho diário.",
              },
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-market",
                documentName: "Panorama do Mercado de IA.pdf",
                page: 18,
                excerpt:
                  "Os critérios de avaliação corporativa enfatizam cada vez mais controles administrativos, preparação para análises de segurança e interoperabilidade.",
              },
            ],
          }
        : {
            id: `msg-${crypto.randomUUID()}`,
            role: "assistant",
            content:
              "A estratégia do Q3 concentra-se em **três prioridades conectadas**:\n\n1. **Respostas confiáveis** com citações diretas, página por página.\n2. **Captura sem atrito** para enviar, processar e organizar documentos.\n3. **Colaboração pronta para equipes** que preserva o contexto das fontes.\n\nOs indicadores recomendados são **cobertura de citações** e **utilidade das respostas**. O Atlas reforça isso ao exigir acesso direto de uma resposta ao trecho de origem.",
            createdAt: new Date().toISOString(),
            citations: [
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-strategy",
                documentName: "Estratégia de Produto Q3.pdf",
                page: 6,
                excerpt:
                  "Nossa estratégia do Q3 concentra-se em três prioridades conectadas: respostas confiáveis, captura de conhecimento sem atrito e colaboração pronta para equipes.",
              },
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-strategy",
                documentName: "Estratégia de Produto Q3.pdf",
                page: 12,
                excerpt:
                  "A cobertura de citações e a utilidade das respostas são nossas principais medidas de qualidade.",
              },
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-atlas",
                documentName: "Requisitos de Produto — Atlas.docx",
                page: 4,
                excerpt:
                  "As equipes devem poder ir de uma resposta citada ao trecho de origem sem perder o contexto da conversa.",
              },
            ],
          };

    conversations = conversations.map((item) =>
      item.id === conversationId
        ? {
            ...item,
            title: item.messages.length === 0 ? content.slice(0, 42) : item.title,
            updatedAt: new Date().toISOString(),
            documentIds,
            messages: [
              ...item.messages,
              {
                id: `msg-${crypto.randomUUID()}`,
                role: "user",
                content,
                createdAt: new Date().toISOString(),
              },
              answer,
            ],
          }
        : item,
    );
    return answer;
  },
};
