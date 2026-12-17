import { useRef, useState, type DragEvent } from "react";
import { FileCheck2, FileUp, LoaderCircle, UploadCloud, X } from "lucide-react";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { collectionsQueryOptions } from "@/lib/queries";
import { documentService } from "@/services/document-service";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { validateDocumentFile } from "@/lib/document-rules";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function UploadDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [collectionId, setCollectionId] = useState("strategy");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const queryClient = useQueryClient();
  const { data: collections } = useSuspenseQuery(collectionsQueryOptions);

  const upload = useMutation({
    mutationFn: documentService.upload,
    onSuccess: async (document) => {
      await queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("Envio iniciado", {
        description: `${document.name} está sendo processado nesta demonstração.`,
      });
      setFile(null);
      onOpenChange(false);
    },
    onError: () =>
      toast.error("Falha no envio", {
        description: "A demonstração local não conseguiu adicionar este arquivo. Tente novamente.",
      }),
  });

  const selectFile = (nextFile?: File) => {
    if (!nextFile) return;
    const validationError = validateDocumentFile(nextFile);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setFile(nextFile);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    selectFile(event.dataTransfer.files[0]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            Adicione à sua base de conhecimento
          </DialogTitle>
          <DialogDescription>
            Envie um documento para torná-lo pesquisável. Os arquivos ficam nesta sessão do
            navegador.
          </DialogDescription>
        </DialogHeader>
        <div
          className={`mt-2 rounded-lg border border-dashed p-6 text-center transition-colors ${dragging ? "border-primary bg-primary/8" : "border-border bg-secondary/25"}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx,.txt"
            className="sr-only"
            aria-label="Escolher documento"
            onChange={(event) => selectFile(event.target.files?.[0])}
          />
          {file ? (
            <div className="flex items-center gap-3 text-left">
              <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-success/10 text-success">
                <FileCheck2 className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{file.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {(file.size / (1024 * 1024)).toFixed(2).replace(".", ",")} MB · Pronto para enviar
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Remover arquivo selecionado"
                onClick={() => setFile(null)}
              >
                <X />
              </Button>
            </div>
          ) : (
            <>
              <div className="mx-auto grid size-11 place-items-center rounded-lg border bg-background text-primary">
                <UploadCloud className="size-5" />
              </div>
              <p className="mt-4 text-sm font-medium">Arraste seu documento para cá</p>
              <p className="mt-1 text-xs text-muted-foreground">
                PDF, DOCX ou TXT · Máximo de 25 MB
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => inputRef.current?.click()}
              >
                <FileUp />
                Escolher arquivo
              </Button>
            </>
          )}
        </div>
        {error && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
        <div className="space-y-2">
          <Label htmlFor="upload-collection">Adicionar à coleção</Label>
          <Select value={collectionId} onValueChange={setCollectionId}>
            <SelectTrigger id="upload-collection">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {collections.map((collection) => (
                <SelectItem key={collection.id} value={collection.id}>
                  {collection.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DialogFooter className="mt-2 gap-2 sm:space-x-0">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            disabled={!file || upload.isPending}
            onClick={() => file && upload.mutate({ file, collectionId })}
          >
            {upload.isPending ? <LoaderCircle className="animate-spin" /> : <UploadCloud />}
            {upload.isPending ? "Enviando..." : "Enviar documento"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
