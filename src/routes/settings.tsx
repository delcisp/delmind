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
      "Settings | DelMind",
      "Manage your DelMind profile, appearance, and workspace notifications.",
    ),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [processingEmails, setProcessingEmails] = useState(true);
  const [answerEmails, setAnswerEmails] = useState(false);
  const saveProfile = (event: FormEvent) => {
    event.preventDefault();
    toast.success("Profile changes applied to this demo");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 lg:px-8 lg:py-8">
      <PageHeader
        title="Settings"
        description="Manage your personal details and tailor the workspace to how you work."
      />
      <Tabs defaultValue="profile" className="mt-7">
        <TabsList className="h-10 bg-secondary/60">
          <TabsTrigger value="profile">
            <UserRound />
            Profile
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette />
            Appearance
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell />
            Notifications
          </TabsTrigger>
        </TabsList>
        <TabsContent value="profile" className="mt-5">
          <form onSubmit={saveProfile} className="rounded-lg border bg-card">
            <div className="border-b p-5">
              <h2 className="font-display text-sm font-semibold">Personal information</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Your profile details for this demo workspace.
              </p>
            </div>
            <div className="p-5">
              <div className="mb-6 flex items-center gap-4">
                <span className="grid size-14 place-items-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
                  DS
                </span>
                <div>
                  <p className="text-sm font-medium">Delciane Souza</p>
                  <p className="mt-1 text-xs text-muted-foreground">Workspace owner</p>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="settings-name">Full name</Label>
                  <Input id="settings-name" defaultValue="Delciane Souza" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="settings-email">Email address</Label>
                  <Input id="settings-email" type="email" defaultValue="delciane@example.com" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="settings-workspace">Workspace name</Label>
                  <Input id="settings-workspace" defaultValue="Northstar workspace" />
                </div>
              </div>
            </div>
            <div className="flex justify-end border-t bg-secondary/15 px-5 py-4">
              <Button type="submit">Save changes</Button>
            </div>
          </form>
        </TabsContent>
        <TabsContent value="appearance" className="mt-5">
          <section className="rounded-lg border bg-card">
            <div className="border-b p-5">
              <h2 className="font-display text-sm font-semibold">Interface theme</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Choose the appearance that is most comfortable for you.
              </p>
            </div>
            <div className="grid gap-3 p-5 sm:grid-cols-3">
              {[
                {
                  id: "light" as const,
                  label: "Light",
                  description: "Bright and clear",
                  icon: Sun,
                },
                { id: "dark" as const, label: "Dark", description: "Focused and calm", icon: Moon },
                {
                  id: "system" as const,
                  label: "System",
                  description: "Match your device",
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
              <h2 className="font-display text-sm font-semibold">Email notifications</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Demo preferences are kept for this session only.
              </p>
            </div>
            <div className="divide-y px-5">
              <div className="flex items-center justify-between gap-4 py-5">
                <div>
                  <Label htmlFor="processing-emails">Document processing</Label>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Know when a document is ready or needs attention.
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
                  <Label htmlFor="answer-emails">Long-running answers</Label>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Get notified when a complex answer is ready.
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
              <Button onClick={() => toast.success("Notification preferences saved for this demo")}>
                Save preferences
              </Button>
            </div>
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
}
