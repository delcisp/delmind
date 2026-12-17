import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Check, Laptop, Moon, Palette, Sun, UserRound } from "lucide-react";
import { toast } from "sonner";
import { pageHead } from "@/lib/metadata";
import { useTheme } from "@/hooks/use-theme";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/settings")({
  head: () =>
    pageHead(
      "Configurações | DelMind",
      "Gerencie seu perfil DelMind, a aparência e as notificações do espaço de trabalho.",
    ),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [processingEmails, setProcessingEmails] = useState(true);
  const [answerEmails, setAnswerEmails] = useState(false);
  const saveProfile = (event: FormEvent) => {
    event.preventDefault();
    toast.success("Alterações do perfil aplicadas nesta demonstração");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 lg:px-8 lg:py-8">
      <PageHeader
        title="Configurações"
        description="Gerencie seus dados pessoais e adapte o espaço de trabalho à sua forma de trabalhar."
      />
      <Tabs defaultValue="profile" className="mt-7">
        <TabsList className="h-10 bg-secondary/60">
          <TabsTrigger value="profile">
            <UserRound />
            Perfil
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette />
            Aparência
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell />
            Notificações
          </TabsTrigger>
        </TabsList>
        <TabsContent value="profile" className="mt-5">
          <form onSubmit={saveProfile} className="rounded-lg border bg-card">
            <div className="border-b p-5">
              <h2 className="font-display text-sm font-semibold">Informações pessoais</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Os dados do seu perfil neste espaço de demonstração.
              </p>
            </div>
            <div className="p-5">
              <div className="mb-6 flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                  DS
                </span>
                <div>
                  <p className="text-sm font-medium">Delciane Souza</p>
                  <p className="mt-1 text-xs text-muted-foreground">Proprietária do espaço</p>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="settings-name">Nome completo</Label>
                  <Input id="settings-name" defaultValue="Delciane Souza" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="settings-email">Endereço de e-mail</Label>
                  <Input id="settings-email" type="email" defaultValue="delciane@exemplo.com" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="settings-workspace">Nome do espaço de trabalho</Label>
                  <Input id="settings-workspace" defaultValue="Espaço Northstar" />
                </div>
              </div>
            </div>
            <div className="flex justify-end border-t bg-secondary/15 px-5 py-4">
              <Button type="submit">Salvar alterações</Button>
            </div>
          </form>
        </TabsContent>
        <TabsContent value="appearance" className="mt-5">
          <section className="rounded-lg border bg-card">
            <div className="border-b p-5">
              <h2 className="font-display text-sm font-semibold">Tema da interface</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Escolha a aparência mais confortável para você.
              </p>
            </div>
            <div className="grid gap-3 p-5 sm:grid-cols-3">
              {[
                {
                  id: "light" as const,
                  label: "Claro",
                  description: "Claro e nítido",
                  icon: Sun,
                },
                {
                  id: "dark" as const,
                  label: "Escuro",
                  description: "Focado e tranquilo",
                  icon: Moon,
                },
                {
                  id: "system" as const,
                  label: "Sistema",
                  description: "Igual ao seu dispositivo",
                  icon: Laptop,
                },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => setTheme(option.id)}
                  className={`relative rounded-lg border p-4 text-left transition-colors ${theme === option.id ? "border-primary bg-primary/7" : "hover:border-primary/35"}`}
                >
                  <option.icon
                    className={`size-5 ${theme === option.id ? "text-primary" : "text-muted-foreground"}`}
                  />
                  <p className="mt-4 text-sm font-medium">{option.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{option.description}</p>
                  {theme === option.id && (
                    <span className="absolute right-3 top-3 grid size-4 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-2.5" />
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        </TabsContent>
        <TabsContent value="notifications" className="mt-5">
          <section className="rounded-lg border bg-card">
            <div className="border-b p-5">
              <h2 className="font-display text-sm font-semibold">Notificações por e-mail</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                As preferências da demonstração são mantidas apenas nesta sessão.
              </p>
            </div>
            <div className="divide-y px-5">
              <div className="flex items-center justify-between gap-4 py-5">
                <div>
                  <Label htmlFor="processing-emails">Processamento de documentos</Label>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Saiba quando um documento estiver pronto ou precisar de atenção.
                  </p>
                </div>
                <Switch
                  id="processing-emails"
                  checked={processingEmails}
                  onCheckedChange={setProcessingEmails}
                />
              </div>
              <div className="flex items-center justify-between gap-4 py-5">
                <div>
                  <Label htmlFor="answer-emails">Respostas demoradas</Label>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Receba um aviso quando uma resposta complexa estiver pronta.
                  </p>
                </div>
                <Switch
                  id="answer-emails"
                  checked={answerEmails}
                  onCheckedChange={setAnswerEmails}
                />
              </div>
            </div>
            <div className="flex justify-end border-t bg-secondary/15 px-5 py-4">
              <Button
                onClick={() =>
                  toast.success("Preferências de notificação salvas nesta demonstração")
                }
              >
                Salvar preferências
              </Button>
            </div>
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
}
