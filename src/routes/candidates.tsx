import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { candidates, initials } from "@/lib/mock-data";

export const Route = createFileRoute("/candidates")({
  head: () => ({ meta: [{ title: "Candidates — SmartHire" }] }),
  component: CandidatesPage,
});

function CandidatesPage() {
  return (
    <AppShell>
      <PageHeader
        title="Candidates"
        subtitle="Search, screen and shortlist your talent pool."
        actions={<Button className="gap-2" onClick={() => toast.success("Candidate added")}><Plus className="h-4 w-4" />Add Candidate</Button>}
      />
      <Card className="rounded-xl border-border/60 p-4 shadow-soft">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="h-10 pl-9" placeholder="Search by name, email or role…" />
        </div>
      </Card>

      <Card className="mt-4 overflow-hidden rounded-xl border-border/60 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                {["Candidate", "Email", "Role", "Experience", "Notice", "Skills"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {candidates.map((c) => (
                <tr key={c.id} className="border-t border-border/60 transition-colors hover:bg-muted/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">{initials(c.name)}</AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{c.email}</td>
                  <td className="px-4 py-3">{c.role}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.experience}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.notice}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {c.skills.map((s) => <Badge key={s} variant="secondary" className="rounded-full text-xs">{s}</Badge>)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
