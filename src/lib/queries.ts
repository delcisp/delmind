import { queryOptions } from "@tanstack/react-query";
import { mockActivity } from "@/data/mock-data";
import { collectionService } from "@/services/collection-service";
import { documentService } from "@/services/document-service";
import { mockChatService } from "@/services/mock/chat-service";

export const documentsQueryOptions = queryOptions({
  queryKey: ["documents"],
  queryFn: () => documentService.list(),
  staleTime: Number.POSITIVE_INFINITY,
});

export const documentQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["documents", id],
    queryFn: () => documentService.get(id),
    staleTime: Number.POSITIVE_INFINITY,
  });

export const collectionsQueryOptions = queryOptions({
  queryKey: ["collections"],
  queryFn: () => collectionService.list(),
  staleTime: Number.POSITIVE_INFINITY,
});

export const conversationsQueryOptions = queryOptions({
  queryKey: ["conversations"],
  queryFn: () => mockChatService.list(),
  staleTime: Number.POSITIVE_INFINITY,
});

export const conversationQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["conversations", id],
    queryFn: () => mockChatService.get(id),
    staleTime: Number.POSITIVE_INFINITY,
  });

export const activityQueryOptions = queryOptions({
  queryKey: ["activity"],
  queryFn: async () => mockActivity,
  staleTime: Number.POSITIVE_INFINITY,
});
