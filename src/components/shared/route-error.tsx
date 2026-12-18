import { AlertCircle } from "lucide-react";
import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { errorMessage } from "@/services/api/client";
import { Button } from "@/components/ui/button";

export function RouteError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  const queryReset = useQueryErrorResetBoundary();
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <div className="max-w-md text-center">
        <AlertCircle className="mx-auto size-8 text-destructive" />
        <h1 className="mt-4 font-display text-lg font-semibold">
          Não foi possível carregar esta visualização
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{errorMessage(error)}</p>
        <Button
          className="mt-5"
          onClick={() => {
            queryReset.reset();
            router.invalidate();
            reset();
          }}
        >
          Tentar novamente
        </Button>
      </div>
    </div>
  );
}
