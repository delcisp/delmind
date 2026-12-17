import { useEffect, useState } from "react";
import {
  Bell,
  CheckCheck,
  ChevronRight,
  Command,
  FileText,
  Laptop,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { documentsQueryOptions } from "@/lib/queries";
import { useTheme } from "@/hooks/use-theme";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";

const pageNames: Record<string, string> = {
  "/": "Visão geral",
  "/documents": "Meus documentos",
  "/collections": "Coleções",
  "/assistant": "Assistente de IA",
  "/conversations": "Histórico de conversas",
  "/settings": "Configurações",
};

export function AppHeader() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { theme, setTheme } = useTheme();
  const { data: documents = [] } = useQuery(documentsQueryOptions);
  const title = pathname.startsWith("/documents/")
    ? "Detalhes do documento"
    : (pageNames[pathname] ?? "Espaço de trabalho");
  const results = documents
    .filter((document) => document.name.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 5);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur-md sm:px-6">
        <SidebarTrigger className="size-8 text-muted-foreground" />
        <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
          <span>Northstar</span>
          <ChevronRight className="size-3" />
          <span className="font-medium text-foreground">{title}</span>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <Button
            variant="outline"
            className="mr-1 hidden h-8 w-56 justify-start gap-2 border-border/80 bg-secondary/35 font-normal text-muted-foreground shadow-none md:flex"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="size-3.5" />
            <span className="text-xs">Pesquisar no seu espaço</span>
            <span className="ml-auto flex items-center gap-0.5 rounded border bg-background px-1.5 py-0.5 text-[10px]">
              <Command className="size-2.5" />K
            </span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-8 text-muted-foreground md:hidden"
            aria-label="Pesquisar no espaço de trabalho"
            onClick={() => setSearchOpen(true)}
          >
            <Search />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative size-8 text-muted-foreground"
                aria-label="Notificações"
              >
                <Bell />
                <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-2">
              <DropdownMenuLabel className="flex items-center justify-between px-2 py-2">
                Notificações
                <CheckCheck className="size-4 text-muted-foreground" />
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="p-2">
                <div className="rounded-md bg-primary/8 p-3">
                  <p className="text-xs font-medium">Seu documento de estratégia está pronto</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    24 páginas indexadas e prontas para pesquisa.
                  </p>
                  <p className="mt-2 text-[10px] text-muted-foreground">há 49 minutos</p>
                </div>
                <div className="mt-1 p-3">
                  <p className="text-xs font-medium">O processamento precisa de atenção</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    O aditivo de tratamento de dados não pôde ser indexado.
                  </p>
                  <Link
                    to="/documents"
                    search={{ status: "failed" }}
                    className="mt-2 inline-block text-[11px] font-medium text-primary"
                  >
                    Revisar documento
                  </Link>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 text-muted-foreground"
                aria-label="Mudar tema"
              >
                {theme === "light" ? <Sun /> : theme === "system" ? <Laptop /> : <Moon />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme("light")}>
                <Sun />
                Claro{theme === "light" && <span className="ml-auto text-primary">✓</span>}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                <Moon />
                Escuro{theme === "dark" && <span className="ml-auto text-primary">✓</span>}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>
                <Laptop />
                Sistema{theme === "system" && <span className="ml-auto text-primary">✓</span>}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="top-[18%] max-w-xl translate-y-0 gap-0 overflow-hidden p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Pesquisar no espaço de trabalho</DialogTitle>
            <DialogDescription>Encontre documentos pelo nome.</DialogDescription>
          </DialogHeader>
          <div className="flex items-center border-b px-4">
            <Search className="size-4 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Pesquisar documentos..."
              className="h-14 border-0 bg-transparent shadow-none focus-visible:ring-0"
            />
          </div>
          <div className="max-h-80 overflow-y-auto p-2">
            <p className="px-2 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Documentos
            </p>
            {results.map((document) => (
              <Link
                key={document.id}
                to="/documents/$documentId"
                params={{ documentId: document.id }}
                onClick={() => setSearchOpen(false)}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 hover:bg-accent"
              >
                <FileText className="size-4 text-muted-foreground" />
                <span className="min-w-0 flex-1 truncate text-sm">{document.name}</span>
                <span className="text-xs text-muted-foreground">{document.fileType}</span>
              </Link>
            ))}
            {results.length === 0 && (
              <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                Nenhum documento encontrado.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
