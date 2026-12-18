import { z } from "zod";
import type { ChatService } from "../chat-service";
import { apiClient, ApiError } from "./client";
import { conversationSchema, messageSchema, parseContract } from "./contracts";
const path = (id: string) => `/conversations/${encodeURIComponent(id)}`;
export const httpChatService: ChatService = {
  async list() {
    return parseContract(z.array(conversationSchema), await apiClient<unknown>("/conversations"));
  },
  async get(id) {
    if (!id) return undefined;
    try {
      return parseContract(conversationSchema, await apiClient<unknown>(path(id)));
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return undefined;
      throw error;
    }
  },
  async create() {
    return parseContract(
      conversationSchema,
      await apiClient<unknown>("/conversations", { method: "POST", body: "{}" }),
    );
  },
  async remove(id) {
    await apiClient<unknown>(path(id), { method: "DELETE" });
  },
  async sendMessage({ conversationId, content, documentIds }) {
    return parseContract(
      messageSchema,
      await apiClient<unknown>(`${path(conversationId)}/messages`, {
        method: "POST",
        body: JSON.stringify({ content, documentIds }),
      }),
    );
  },
};
