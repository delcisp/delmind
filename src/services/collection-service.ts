import { mockCollections } from "@/data/mock-data";
import type { DocumentCollection } from "@/types";

let collections = mockCollections.map((collection) => ({ ...collection }));

export const collectionService = {
  async list() {
    return collections.map((collection) => ({ ...collection }));
  },
  async create(input: Pick<DocumentCollection, "name" | "description">) {
    const collection: DocumentCollection = {
      id: `collection-${crypto.randomUUID()}`,
      ...input,
      documentCount: 0,
      color: "violet",
      updatedAt: "Created just now",
    };
    collections = [...collections, collection];
    return collection;
  },
};
