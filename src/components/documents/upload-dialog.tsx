import { useRef, useState } from "react";
import { FileUp, LoaderCircle, UploadCloud, X } from "lucide-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { collectionsQueryOptions } from "@/lib/queries";
import { isDemoMode } from "@/services/config";
import { useDocumentUploads } from "@/hooks/use-document-uploads";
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
import { Progress } from "@/components/ui/progress";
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
  const [collectionId, setCollectionId] = useState("");
  const [dragging, setDragging] = useState(false);
  const { data: collections } = useSuspenseQuery(collectionsQueryOptions);
  const uploads = useDocumentUploads();
  const selectedCollection = collections.some((item) => item.id === collectionId)
    ? collectionId
    : (collections[0]?.id ?? "");
  const close = (next: boolean) => {
    if (!next) uploads.reset();
    onOpenChange(next);
  };
  const ready = uploads.items.some(
    (item) =>
      item.state !== "done" &&
      ![
        "O arquivo está vazio.",
        "Escolha um arquivo PDF, DOCX ou TXT.",
        "Os arquivos devem ter no máximo 25 MB.",
        "O tipo MIME não corresponde à extensão do arquivo.",
      ].includes(item.error),
  );
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            Adicione à sua base de conhecimento
          </DialogTitle>
          <DialogDescription>
            {isDemoMode
              ? "Demonstração: os arquivos ficam nesta sessão. O progresso e o processamento são simulados."
              : "Envie arquivos à API. O processamento só será confirmado pelo servidor."}
          </DialogDescription>
        </DialogHeader>
        <div
          className={`mt-2 rounded-lg border border-dashed p-6 text-center transition-colors ${dragging ? "border-primary bg-primary/8" : "border-border bg-secondary/25"}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            if (!uploads.isPending) uploads.select(Array.from(event.dataTransfer.files));
          }}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.docx,.txt"
            className="sr-only"
            aria-label="Escolher documento"
            disabled={uploads.isPending}
            onChange={(event) => {
              uploads.select(Array.from(event.target.files ?? []));
              event.target.value = "";
            }}
          />
          <UploadCloud className="mx-auto size-6 text-primary" />
          <p className="mt-3 text-sm font-medium">Arraste seus documentos para cá</p>
          <p className="mt-1 text-xs text-muted-foreground">
            PDF, DOCX ou TXT · Máximo de 25 MB por arquivo
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            disabled={uploads.isPending}
            onClick={() => inputRef.current?.click()}
          >
            <FileUp />
            Escolher arquivos
          </Button>
        </div>
        {uploads.selectionError && (
          <p role="alert" className="text-xs text-destructive">
            {uploads.selectionError}
          </p>
        )}
        <div className="max-h-60 space-y-3 overflow-auto" aria-live="polite">
          {uploads.items.map((item) => (
            <div key={item.key} className="rounded-md border p-3">
              <div className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.file.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.file.name.split(".").pop()?.toUpperCase()} ·{" "}
                    {(item.file.size / (1024 * 1024)).toFixed(2).replace(".", ",")} MB ·{" "}
                    {item.state === "done"
                      ? "Enviado · consulte o status na biblioteca"
                      : item.state === "uploading"
                        ? `Enviando ${item.progress}%`
                        : item.state === "ready"
                          ? "Pronto para enviar"
                          : item.state === "cancelled"
                            ? "Cancelado"
                            : "Falha no envio"}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`${item.state === "uploading" ? "Cancelar envio de" : "Remover"} ${item.file.name}`}
                  onClick={() =>
                    item.state === "uploading" ? uploads.cancel(item.key) : uploads.remove(item.key)
                  }
                >
                  <X />
                </Button>
              </div>
              {item.state === "uploading" && (
                <Progress
                  aria-label={`Progresso de ${item.file.name}`}
                  value={item.progress}
                  className="mt-2 h-1.5"
                />
              )}
              {item.error && (
                <p role="alert" className="mt-2 text-xs text-destructive">
                  {item.error}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <Label htmlFor="upload-collection">Adicionar à coleção</Label>
          <Select
            value={selectedCollection}
            onValueChange={setCollectionId}
            disabled={uploads.isPending}
          >
            <SelectTrigger id="upload-collection">
              <SelectValue placeholder="Selecione uma coleção" />
            </SelectTrigger>
            <SelectContent>
              {collections.map((collection) => (
                <SelectItem key={collection.id} value={collection.id}>
                  {collection.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {!collections.length && (
            <p className="text-xs text-muted-foreground">
              Crie uma coleção antes de enviar documentos.
            </p>
          )}
        </div>
        <DialogFooter className="mt-2 gap-2 sm:space-x-0">
          <Button variant="ghost" onClick={() => close(false)}>
            {uploads.isPending ? "Cancelar todos e fechar" : "Fechar"}
          </Button>
          <Button
            disabled={!ready || uploads.isPending || !selectedCollection}
            onClick={() => uploads.start(selectedCollection)}
          >
            {uploads.isPending ? <LoaderCircle className="animate-spin" /> : <UploadCloud />}
            {uploads.isPending ? "Enviando..." : "Enviar documentos"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
