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
      title: "New conversation",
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
    if (!conversation) throw new Error("Conversation not found");

    const isRenewalQuestion = /renew|termination|northstar|agreement/i.test(content);
    const isResearchQuestion = /research|customer|enterprise|buyer/i.test(content);
    const answer: ChatMessage = isRenewalQuestion
      ? {
          id: `msg-${crypto.randomUUID()}`,
          role: "assistant",
          content:
            "The Northstar agreement renews automatically for **successive 12-month terms**. Either party must give written notice at least **60 days before the current term ends**.\n\nThe agreement also includes a 30-day cure period for material breaches. Review the cited clauses before making a contractual decision.",
          createdAt: new Date().toISOString(),
          citations: [
            {
              id: `cite-${crypto.randomUUID()}`,
              documentId: "doc-agreement",
              documentName: "Vendor Agreement — Northstar.pdf",
              page: 8,
              excerpt:
                "This Agreement automatically renews for successive twelve (12) month terms unless either party provides written notice at least sixty (60) days prior to renewal.",
            },
            {
              id: `cite-${crypto.randomUUID()}`,
              documentId: "doc-agreement",
              documentName: "Vendor Agreement — Northstar.pdf",
              page: 14,
              excerpt:
                "A material breach may be remedied within thirty (30) days of written notice before termination takes effect.",
            },
          ],
        }
      : isResearchQuestion
        ? {
            id: `msg-${crypto.randomUUID()}`,
            role: "assistant",
            content:
              "Across the research, enterprise buyers consistently prioritize **three things**:\n\n- **Verifiability:** answers must lead to inspectable source passages.\n- **Control:** teams need clear document permissions and retention policies.\n- **Fit:** the product should support existing document workflows rather than replace them.\n\nThe market analysis suggests that trustworthy retrieval is becoming a baseline expectation, not a differentiator.",
            createdAt: new Date().toISOString(),
            citations: [
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-interviews",
                documentName: "Enterprise Interview Notes.txt",
                page: 3,
                excerpt:
                  "Participants repeatedly described citations and source inspection as prerequisites for using generated answers in daily work.",
              },
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-market",
                documentName: "AI Market Landscape.pdf",
                page: 18,
                excerpt:
                  "Enterprise evaluation criteria increasingly emphasize administrative controls, security review readiness, and interoperability.",
              },
            ],
          }
        : {
            id: `msg-${crypto.randomUUID()}`,
            role: "assistant",
            content:
              "The Q3 strategy centers on **three connected priorities**:\n\n1. **Trustworthy answers** with direct, page-level citations.\n2. **Frictionless capture** for uploading, processing, and organizing documents.\n3. **Team-ready collaboration** that preserves source context.\n\nThe recommended leading indicators are **citation coverage** and **answer usefulness**. Atlas reinforces this with a requirement to move directly from an answer to its source passage.",
            createdAt: new Date().toISOString(),
            citations: [
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-strategy",
                documentName: "Q3 Product Strategy.pdf",
                page: 6,
                excerpt:
                  "Our Q3 strategy focuses on three connected priorities: trustworthy answers, frictionless knowledge capture, and team-ready collaboration.",
              },
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-strategy",
                documentName: "Q3 Product Strategy.pdf",
                page: 12,
                excerpt:
                  "Citation coverage and answer usefulness are our primary quality measures.",
              },
              {
                id: `cite-${crypto.randomUUID()}`,
                documentId: "doc-atlas",
                documentName: "Product Requirements — Atlas.docx",
                page: 4,
                excerpt:
                  "Teams must move from a cited answer to the underlying passage without losing conversation context.",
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
