import { queryOptions } from "@tanstack/react-query";
import { dashboardService } from "@/services/dashboard-service";
import { userService } from "@/services/user-service";
import { isDemoMode } from "@/services/config";
import { collectionService } from "@/services/collection-service";
import { documentService } from "@/services/document-service";
import { chatService } from "@/services/chat-service";

export const documentsQueryOptions = queryOptions({
  queryKey: ["documents"],
  queryFn: () => documentService.list(),
  staleTime: isDemoMode ? Number.POSITIVE_INFINITY : 0,
});

export const documentQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["documents", id],
    queryFn: () => documentService.get(id),
    staleTime: isDemoMode ? Number.POSITIVE_INFINITY : 0,
  });

export const collectionsQueryOptions = queryOptions({
  queryKey: ["collections"],
  queryFn: () => collectionService.list(),
  staleTime: isDemoMode ? Number.POSITIVE_INFINITY : 0,
});

export const conversationsQueryOptions = queryOptions({
  queryKey: ["conversations"],
  queryFn: () => chatService.list(),
  staleTime: isDemoMode ? Number.POSITIVE_INFINITY : 0,
});

export const conversationQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["conversations", id],
    queryFn: () => chatService.get(id),
    staleTime: isDemoMode ? Number.POSITIVE_INFINITY : 0,
  });

export const activityQueryOptions = queryOptions({
  queryKey: ["activity"],
  queryFn: () => dashboardService.activity(),
  staleTime: isDemoMode ? Number.POSITIVE_INFINITY : 0,
});

export const profileQueryOptions = queryOptions({
  queryKey: ["profile"],
  queryFn: () => userService.get(),
  staleTime: isDemoMode ? Number.POSITIVE_INFINITY : 0,
});
