import type { KnowledgeDocument, UploadDocumentInput, UploadOptions } from "@/types";
import { selectService } from "./config";
import { httpDocumentService } from "./api/document-service";
import { mockDocumentService } from "@/services/mock/document-service";

export interface DocumentService {
  list(): Promise<KnowledgeDocument[]>;
  get(id: string): Promise<KnowledgeDocument | undefined>;
  upload(input: UploadDocumentInput, options?: UploadOptions): Promise<KnowledgeDocument>;
  remove(id: string): Promise<void>;
  retry(id: string): Promise<void>;
}

export const documentService = selectService<DocumentService>(
  mockDocumentService,
  httpDocumentService,
);
