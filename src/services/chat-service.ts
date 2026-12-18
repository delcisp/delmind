import type { Conversation, ChatMessage, SendMessageInput } from "@/types";
import { selectService } from "./config";
import { mockChatService } from "./mock/chat-service";
import { httpChatService } from "./api/chat-service";
export interface ChatService {
  list(): Promise<Conversation[]>;
  get(id: string): Promise<Conversation | undefined>;
  create(): Promise<Conversation>;
  remove(id: string): Promise<void>;
  sendMessage(input: SendMessageInput): Promise<ChatMessage>;
}
export const chatService = selectService<ChatService>(mockChatService, httpChatService);
