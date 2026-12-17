import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, Files, FolderClosed, FolderPlus, Plus } from "lucide-react";
import { toast } from "sonner";
import { collectionsQueryOptions, documentsQueryOptions } from "@/lib/queries";
import { collectionService } from "@/services/collection-service";
import { pageHead } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/page-header";
import { RouteError } from "@/components/shared/route-error";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/collections")({
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(collectionsQueryOptions),
      context.queryClient.ensureQueryData(documentsQueryOptions),
    ]),
  head: () =>
    pageHead(
      "Coleções | DelMind",
      "Organize documentos em coleções de conhecimento específicas para obter respostas melhores.",
    ),
  component: CollectionsPage,
  errorComponent: RouteError,
});

const collectionColors = {
  violet: "bg-primary/10 text-primary border-primary/20",
  blue: "bg-info/10 text-info border-info/20",
  green: "bg-success/10 text-success border-success/20",
  amber: "bg-warning/10 text-warning border-warning/20",
};

const formatDocumentCount = (count: number) =>
  `${count} ${count === 1 ? "documento" : "documentos"}`;

function CollectionsPage() {
  const { data: collections } = useSuspenseQuery(collectionsQueryOptions);
  const { data: documents } = useSuspenseQuery(documentsQueryOptions);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const queryClient = useQueryClient();
  const create = useMutation({
    mutationFn: collectionService.create,
    onSuccess: async (collection) => {
      await queryClient.invalidateQueries({ queryKey: ["collections"] });
      toast.success(`${collection.name} criada`);
      setOpen(false);
      setName("");
      setDescription("");
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim())
      create.mutate({
        name: name.trim(),
        description: description.trim() || "Uma coleção dedicada aos seus documentos.",
      });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-8">
      <PageHeader
        title="Coleções"
        description="Dê a cada projeto uma base de conhecimento dedicada. Organize uma vez e consulte exatamente as fontes certas."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus />
            Nova coleção
          </Button>
        }
      />
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {collections.map((collection) => (
          <article
            key={collection.id}
            className="group rounded-lg border bg-card p-5 transition-colors hover:border-primary/30"
          >
            <div className="flex items-start justify-between">
              <span
                className={`grid size-10 place-items-center rounded-lg border ${collectionColors[collection.color]}`}
              >
                <FolderClosed className="size-4" />
              </span>
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="size-8 text-muted-foreground opacity-60 group-hover:opacity-100"
              >
                <Link
                  to="/documents"
                  search={{ collection: collection.id }}
                  aria-label={`Abrir ${collection.name}`}
                >
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <h2 className="mt-5 font-display text-base font-semibold">{collection.name}</h2>
            <p className="mt-2 min-h-10 text-xs leading-5 text-muted-foreground">
              {collection.description}
            </p>
            <div className="mt-5 flex items-center justify-between border-t pt-4">
              <Link
                to="/documents"
                search={{ collection: collection.id }}
                className="flex items-center gap-1.5 text-xs font-medium hover:text-primary"
              >
                <Files className="size-3.5" />
                {formatDocumentCount(
                  documents.filter((document) => document.collectionId === collection.id).length,
                )}
              </Link>
              <span className="text-[10px] text-muted-foreground">{collection.updatedAt}</span>
            </div>
          </article>
        ))}
        <button
          onClick={() => setOpen(true)}
          className="flex min-h-56 flex-col items-center justify-center rounded-lg border border-dashed bg-secondary/15 p-5 text-center transition-colors hover:border-primary/40 hover:bg-primary/5"
        >
          <span className="grid size-10 place-items-center rounded-lg bg-secondary text-muted-foreground">
            <FolderPlus className="size-4" />
          </span>
          <span className="mt-4 text-sm font-medium">Criar uma coleção</span>
          <span className="mt-1.5 text-xs text-muted-foreground">
            Agrupe documentos por projeto ou assunto
          </span>
        </button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <form onSubmit={submit}>
            <DialogHeader>
              <DialogTitle className="font-display text-xl">Criar uma coleção</DialogTitle>
              <DialogDescription>
                Organize documentos relacionados em um espaço dedicado para pesquisa e conversas.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-5 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="collection-name">Nome</Label>
                <Input
                  id="collection-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="ex.: Descoberta de Produto"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="collection-description">Descrição</Label>
                <Textarea
                  id="collection-description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="O que faz parte desta coleção?"
                  className="min-h-24"
                />
              </div>
            </div>
            <DialogFooter className="mt-6 gap-2 sm:space-x-0">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={!name.trim() || create.isPending}>
                Criar coleção
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
