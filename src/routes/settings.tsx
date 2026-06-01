import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sun, Moon, Monitor, Bell, Shield, User as UserIcon, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTheme } from "@/lib/theme";
import { getUser } from "@/lib/auth";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — SmartHire" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const user = getUser();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyPush, setNotifyPush] = useState(false);
  const [twoFa, setTwoFa] = useState(false);

  const themes: { id: "light" | "dark" | "system"; label: string; icon: typeof Sun }[] = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "System", icon: Monitor },
  ];

  return (
    <AppShell>
      <PageHeader title="Settings" subtitle="Manage your profile, preferences and security." />

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList>
          <TabsTrigger value="profile"><UserIcon className="mr-2 h-4 w-4" />Profile</TabsTrigger>
          <TabsTrigger value="appearance"><Sun className="mr-2 h-4 w-4" />Appearance</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="mr-2 h-4 w-4" />Notifications</TabsTrigger>
          <TabsTrigger value="security"><Shield className="mr-2 h-4 w-4" />Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="rounded-xl border-border/60 p-6 shadow-soft">
            <h3 className="text-base font-semibold">Profile</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">Update your personal information.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email2">Email</Label>
                <Input id="email2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <Button className="gap-2" onClick={() => toast.success("Profile updated")}>
                <Save className="h-4 w-4" />Save changes
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card className="rounded-xl border-border/60 p-6 shadow-soft">
            <h3 className="text-base font-semibold">Theme</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">Choose how SmartHire looks to you.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {themes.map((t) => {
                const active = theme === t.id;
                return (
                  <motion.button
                    key={t.id}
                    whileHover={{ y: -2 }}
                    onClick={() => { setTheme(t.id); toast.success(`Theme set to ${t.label}`); }}
                    className={`flex flex-col items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                      active ? "border-primary bg-primary/5 ring-2 ring-primary/30" : "border-border hover:bg-muted/50"
                    }`}
                  >
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${active ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                      <t.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{t.label}</div>
                      <div className="text-xs text-muted-foreground">
                        {t.id === "system" ? "Match device" : `Always ${t.label.toLowerCase()}`}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="rounded-xl border-border/60 p-6 shadow-soft">
            <h3 className="text-base font-semibold">Notifications</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">Pick the updates you want to receive.</p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-border/60 p-4">
                <div>
                  <div className="text-sm font-medium">Email digests</div>
                  <div className="text-xs text-muted-foreground">Daily pipeline summary at 9 AM.</div>
                </div>
                <Switch checked={notifyEmail} onCheckedChange={(v) => { setNotifyEmail(v); toast(v ? "Email digests on" : "Email digests off"); }} />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-border/60 p-4">
                <div>
                  <div className="text-sm font-medium">Push notifications</div>
                  <div className="text-xs text-muted-foreground">Browser alerts for new candidates.</div>
                </div>
                <Switch checked={notifyPush} onCheckedChange={(v) => { setNotifyPush(v); toast(v ? "Push enabled" : "Push disabled"); }} />
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="rounded-xl border-border/60 p-6 shadow-soft">
            <h3 className="text-base font-semibold">Security</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">Protect your account.</p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-border/60 p-4">
                <div>
                  <div className="text-sm font-medium">Two-factor authentication</div>
                  <div className="text-xs text-muted-foreground">Add an extra layer of security.</div>
                </div>
                <Switch checked={twoFa} onCheckedChange={(v) => { setTwoFa(v); toast.success(v ? "2FA enabled" : "2FA disabled"); }} />
              </div>
              <Button variant="outline" onClick={() => toast.info("Password change link sent to your email")}>
                Change password
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </AppShell>
  );
}
