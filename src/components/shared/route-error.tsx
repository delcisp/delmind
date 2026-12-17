import { AlertCircle } from "lucide-react";
import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function RouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <div className="max-w-md text-center">
        <AlertCircle className="mx-auto size-8 text-destructive" />
        <h1 className="mt-4 font-display text-lg font-semibold">
          Não foi possível carregar esta visualização
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Os dados da demonstração podem estar temporariamente indisponíveis. Tente carregar a
          visualização novamente.
        </p>
        <Button
          className="mt-5"
          onClick={() => {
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
