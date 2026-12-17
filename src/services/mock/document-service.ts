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
  async upload({ file, collectionId }: UploadDocumentInput) {
    const collectionNames: Record<string, string> = {
      strategy: "Estratégia de Produto",
      research: "Pesquisa com Clientes",
      legal: "Jurídico e Conformidade",
      operations: "Operações da Equipe",
    };
    const document: KnowledgeDocument = {
      id: `upload-${crypto.randomUUID()}`,
      name: file.name,
      fileType: fileType(file.name),
      size: formatSize(file.size),
      sizeBytes: file.size,
      uploadedAt: new Date().toISOString(),
      status: "processing",
      collectionId,
      collectionName: collectionNames[collectionId] ?? "Estratégia de Produto",
      pages: 1,
      author: "Delciane Souza",
      summary:
        "Seu arquivo está sendo preparado para pesquisa. Esta demonstração local não envia o arquivo para um servidor.",
      fileUrl: URL.createObjectURL(file),
    };
    documents = [document, ...documents];
    window.setTimeout(() => {
      documents = documents.map((item) =>
        item.id === document.id ? { ...item, status: "completed" as const } : item,
      );
      window.dispatchEvent(new CustomEvent("delmind:documents-changed"));
    }, 3200);
    return { ...document };
  },
  async remove(id) {
    documents = documents.filter((document) => document.id !== id);
  },
  async retry(id) {
    documents = documents.map((document) =>
      document.id === id ? { ...document, status: "processing" as const } : document,
    );
    window.setTimeout(() => {
      documents = documents.map((document) =>
        document.id === id ? { ...document, status: "completed" as const } : document,
      );
      window.dispatchEvent(new CustomEvent("delmind:documents-changed"));
    }, 2200);
  },
};
