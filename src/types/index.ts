export type DocumentStatus = "pending" | "processing" | "completed" | "failed";
export type DocumentType = "PDF" | "DOCX" | "TXT";

export interface KnowledgeDocument {
  id: string;
  name: string;
  fileType: DocumentType;
  size: string;
  sizeBytes: number;
  uploadedAt: string;
  status: DocumentStatus;
  collectionId: string;
  collectionName: string;
  pages: number;
  summary: string;
  author: string;
  fileUrl?: string;
}

export interface DocumentCollection {
  id: string;
  name: string;
  description: string;
  documentCount: number;
  color: "violet" | "blue" | "green" | "amber";
  updatedAt: string;
}

export interface Citation {
  id: string;
  documentId: string;
  documentName: string;
  page: number;
  excerpt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
  citations?: Citation[];
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
  documentIds: string[];
  messages: ChatMessage[];
}

export interface ActivityItem {
  id: string;
  type: "upload" | "chat" | "collection" | "processing";
  title: string;
  description: string;
  time: string;
}

export interface UploadDocumentInput {
  file: File;
  collectionId: string;
}

export interface SendMessageInput {
  conversationId: string;
  content: string;
  documentIds: string[];
}
