import { z } from "zod";
import type { CollectionService } from "../collection-service";
import { apiClient, ApiError } from "./client";
import { collectionSchema, parseContract } from "./contracts";
const path = (id: string) => `/collections/${encodeURIComponent(id)}`;
export const httpCollectionService: CollectionService = {
  async list() {
    return parseContract(z.array(collectionSchema), await apiClient<unknown>("/collections"));
  },
  async get(id) {
    try {
      return parseContract(collectionSchema, await apiClient<unknown>(path(id)));
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return undefined;
      throw error;
    }
  },
  async create(input) {
    return parseContract(
      collectionSchema,
      await apiClient<unknown>("/collections", { method: "POST", body: JSON.stringify(input) }),
    );
  },
  async update(id, input) {
    return parseContract(
      collectionSchema,
      await apiClient<unknown>(path(id), { method: "PATCH", body: JSON.stringify(input) }),
    );
  },
  async remove(id) {
    await apiClient<unknown>(path(id), { method: "DELETE" });
  },
};
