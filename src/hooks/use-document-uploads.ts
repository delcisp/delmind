import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { documentService } from "@/services/document-service";
import { errorMessage } from "@/services/api/client";
import { documentFileKey, validateDocumentFile } from "@/lib/document-rules";
export interface UploadItem {
  key: string;
  file: File;
  progress: number;
  state: "ready" | "uploading" | "done" | "error" | "cancelled";
  error: string;
}
export function useDocumentUploads() {
  const [items, setItems] = useState<UploadItem[]>([]);
  const [selectionError, setSelectionError] = useState("");
  const controllers = useRef(new Map<string, AbortController>());
  const busy = useRef(false);
  const queryClient = useQueryClient();
  const update = (key: string, patch: Partial<UploadItem>) =>
    setItems((current) => current.map((item) => (item.key === key ? { ...item, ...patch } : item)));
  useEffect(() => {
    const active = controllers.current;
    return () => {
      active.forEach((controller) => controller.abort());
    };
  }, []);
  const select = (files: File[]) => {
    setSelectionError("");
    setItems((current) => {
      const keys = new Set(current.map((item) => item.key));
      const added: UploadItem[] = [];
      for (const file of files) {
        const key = documentFileKey(file);
        if (keys.has(key)) {
          setSelectionError("Arquivo já selecionado. O envio duplicado foi impedido.");
          continue;
        }
        keys.add(key);
        const error = validateDocumentFile(file) ?? "";
        added.push({ key, file, progress: 0, state: error ? "error" : "ready", error });
      }
      return [...current, ...added];
    });
  };
  const upload = useMutation({
    mutationFn: async ({ collectionId, queue }: { collectionId: string; queue: UploadItem[] }) => {
      await Promise.all(
        queue.map(async (item) => {
          const controller = new AbortController();
          controllers.current.set(item.key, controller);
          update(item.key, { state: "uploading", error: "", progress: 0 });
          try {
            await documentService.upload(
              { file: item.file, collectionId },
              {
                signal: controller.signal,
                onProgress: (progress) => update(item.key, { progress }),
              },
            );
            update(item.key, { state: "done", progress: 100 });
          } catch (error) {
            update(item.key, {
              state: controller.signal.aborted ? "cancelled" : "error",
              error: controller.signal.aborted ? "Envio cancelado." : errorMessage(error),
            });
          } finally {
            controllers.current.delete(item.key);
          }
        }),
      );
      await queryClient.invalidateQueries({ queryKey: ["documents"] });
    },
    onSettled: () => {
      busy.current = false;
    },
  });
  return {
    items,
    selectionError,
    select,
    isPending: upload.isPending,
    start(collectionId: string) {
      if (busy.current || !collectionId) return;
      const queue = items.filter(
        (item) =>
          item.state === "ready" ||
          (item.state === "error" && !validateDocumentFile(item.file)) ||
          item.state === "cancelled",
      );
      if (!queue.length) return;
      busy.current = true;
      upload.mutate({ collectionId, queue });
    },
    cancel(key: string) {
      controllers.current.get(key)?.abort();
    },
    remove(key: string) {
      controllers.current.get(key)?.abort();
      setItems((current) => current.filter((item) => item.key !== key));
    },
    reset() {
      controllers.current.forEach((controller) => controller.abort());
      setItems([]);
      setSelectionError("");
    },
  };
}
