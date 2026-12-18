import { mockCollectionService } from "./collection-service";
import { validateDocumentFile } from "@/lib/document-rules";
import { mockDocuments } from "@/data/mock-data";
import type { DocumentService } from "@/services/document-service";
import type { KnowledgeDocument, UploadDocumentInput } from "@/types";

let documents = mockDocuments.map((document) => ({ ...document }));

function copyDocuments() {
  return documents.map((document) => ({ ...document }));
}

function fileType(name: string): KnowledgeDocument["fileType"] {
  if (name.toLowerCase().endsWith(".docx")) return "DOCX";
  if (name.toLowerCase().endsWith(".txt")) return "TXT";
  return "PDF";
}

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
}

export const mockDocumentService: DocumentService = {
  async list() {
    return copyDocuments();
  },
  async get(id) {
    const document = documents.find((item) => item.id === id);
    return document ? { ...document } : undefined;
  },
  async upload({ file, collectionId }: UploadDocumentInput, options) {
    const invalid = validateDocumentFile(file);
    if (invalid) throw new Error(invalid);
    await new Promise<void>((resolve, reject) => {
      if (options?.signal?.aborted) {
        reject(new DOMException("Envio cancelado.", "AbortError"));
        return;
      }
      const abort = () => {
        clearTimeout(timer);
        reject(new DOMException("Envio cancelado.", "AbortError"));
      };
      const timer = setTimeout(() => {
        options?.signal?.removeEventListener("abort", abort);
        options?.onProgress?.(100);
        resolve();
      }, 300);
      options?.signal?.addEventListener("abort", abort, { once: true });
    });
    const collection = await mockCollectionService.get(collectionId);
    if (!collection) throw new Error("Coleção não encontrada");
    const document: KnowledgeDocument = {
      id: `upload-${crypto.randomUUID()}`,
      name: file.name,
      fileType: fileType(file.name),
      size: formatSize(file.size),
      sizeBytes: file.size,
      uploadedAt: new Date().toISOString(),
      status: "processing",
      collectionId,
      collectionName: collection.name,
      pages: 0,
      author: "Delciane Souza",
      summary:
        "Seu arquivo está sendo preparado para pesquisa. Esta demonstração local não envia o arquivo para um servidor.",
      fileUrl: URL.createObjectURL(file),
    };
    documents = [document, ...documents];
    window.setTimeout(() => {
      documents = documents.map((item) =>
        item.id === document.id ? { ...item, status: "completed" as const, pages: 1 } : item,
      );
      window.dispatchEvent(new CustomEvent("delmind:documents-changed"));
    }, 3200);
    return { ...document };
  },
  async remove(id) {
    const removed = documents.find((item) => item.id === id);
    if (removed?.fileUrl?.startsWith("blob:")) URL.revokeObjectURL(removed.fileUrl);
    documents = documents.filter((document) => document.id !== id);
  },
  async retry(id) {
    documents = documents.map((document) =>
      document.id === id ? { ...document, status: "processing" as const } : document,
    );
    window.setTimeout(() => {
      documents = documents.map((document) =>
        document.id === id ? { ...document, status: "completed" as const, pages: 1 } : document,
      );
      window.dispatchEvent(new CustomEvent("delmind:documents-changed"));
    }, 2200);
  },
};
