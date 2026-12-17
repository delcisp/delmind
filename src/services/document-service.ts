import type { KnowledgeDocument, UploadDocumentInput } from "@/types";
import { mockDocumentService } from "@/services/mock/document-service";

export interface DocumentService {
  list(): Promise<KnowledgeDocument[]>;
  get(id: string): Promise<KnowledgeDocument | undefined>;
  upload(input: UploadDocumentInput): Promise<KnowledgeDocument>;
  remove(id: string): Promise<void>;
  retry(id: string): Promise<void>;
}

// Explicit demo adapter. Replace this export with the HTTP adapter when the API is ready.
export const documentService: DocumentService = mockDocumentService;
