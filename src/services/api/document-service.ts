import { validateDocumentFile } from "@/lib/document-rules";
import { z } from "zod";
import type { DocumentService } from "../document-service";
import { apiClient, ApiError } from "./client";
import { documentSchema, parseContract } from "./contracts";
export const httpDocumentService: DocumentService = {
  async list() {
    return parseContract(z.array(documentSchema), await apiClient<unknown>("/documents"));
  },
  async get(id) {
    try {
      return parseContract(
        documentSchema,
        await apiClient<unknown>(`/documents/${encodeURIComponent(id)}`),
      );
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return undefined;
      throw error;
    }
  },
  async upload({ file, collectionId }, options) {
    const invalid = validateDocumentFile(file);
    if (invalid) throw new Error(invalid);
    const body = new FormData();
    body.append("file", file);
    body.append("collectionId", collectionId);
    return parseContract(
      documentSchema,
      await apiClient<unknown>("/documents", { method: "POST", body, ...options }),
    );
  },
  async remove(id) {
    await apiClient<unknown>(`/documents/${encodeURIComponent(id)}`, { method: "DELETE" });
  },
  async retry(id) {
    await apiClient<unknown>(`/documents/${encodeURIComponent(id)}/reprocess`, { method: "POST" });
  },
};
