import { LoaderCircle, Inbox } from "lucide-react";
export function LoadingState() {
  return (
    <div
      role="status"
      className="flex min-h-64 items-center justify-center gap-2 p-6 text-sm text-muted-foreground"
    >
      <LoaderCircle className="size-5 animate-spin" />
      Carregando dados...
    </div>
  );
}
export function EmptyState({ message }: { message: string }) {
  return (
    <div className="p-8 text-center text-sm text-muted-foreground">
      <Inbox className="mx-auto mb-3 size-5" />
      {message}
    </div>
  );
}
