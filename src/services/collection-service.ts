import type { DocumentCollection } from "@/types";
import { selectService } from "./config";
import { mockCollectionService } from "./mock/collection-service";
import { httpCollectionService } from "./api/collection-service";
export type CollectionInput = Pick<DocumentCollection, "name" | "description">;
export interface CollectionService {
  list(): Promise<DocumentCollection[]>;
  get(id: string): Promise<DocumentCollection | undefined>;
  create(input: CollectionInput): Promise<DocumentCollection>;
  update(id: string, input: CollectionInput): Promise<DocumentCollection>;
  remove(id: string): Promise<void>;
}
export const collectionService = selectService<CollectionService>(
  mockCollectionService,
  httpCollectionService,
);
