import { mockCollections } from "@/data/mock-data";
import type { DocumentCollection } from "@/types";

let collections = mockCollections.map((collection) => ({ ...collection }));

export const mockCollectionService = {
  async list() {
    return collections.map((collection) => ({ ...collection }));
  },
  async get(id: string) {
    return collections.find((item) => item.id === id);
  },
  async update(id: string, input: Pick<DocumentCollection, "name" | "description">) {
    const current = collections.find((item) => item.id === id);
    if (!current) throw new Error("Coleção não encontrada");
    const updated = { ...current, ...input, updatedAt: "Atualizada agora" };
    collections = collections.map((item) => (item.id === id ? updated : item));
    return { ...updated };
  },
  async remove(id: string) {
    collections = collections.filter((item) => item.id !== id);
  },
  async create(input: Pick<DocumentCollection, "name" | "description">) {
    const collection: DocumentCollection = {
      id: `collection-${crypto.randomUUID()}`,
      ...input,
      documentCount: 0,
      color: "violet",
      updatedAt: "Criada agora",
    };
    collections = [...collections, collection];
    return collection;
  },
};
