import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, ArrowUpDown } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { jobDescriptions } from "@/lib/mock-data";

export const Route = createFileRoute("/jobs")({
  head: () => ({ meta: [{ title: "Job Descriptions — SmartHire" }] }),
  component: Jobs,
});

const statusTone: Record<string, string> = {
  Active: "bg-[oklch(0.7_0.17_155/0.15)] text-[oklch(0.45_0.16_155)]",
  "In Review": "bg-[oklch(0.8_0.16_85/0.18)] text-[oklch(0.45_0.15_85)]",
  Draft: "bg-muted text-foreground",
  Archived: "bg-secondary text-secondary-foreground",
};

function Jobs() {
  return (
    <AppShell>
      <PageHeader
        title="Job Descriptions"
        subtitle="Create, review and track every JD in one place."
        actions={<Button className="gap-2" onClick={() => toast.success("New JD created")}><Plus className="h-4 w-4" />Create JD</Button>}
      />
      <Card className="rounded-xl border-border/60 p-4 shadow-soft">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="h-9 pl-9" placeholder="Search roles…" />
          </div>
          {["Client", "Experience", "JD Score", "Created By", "Sort by"].map((label) => (
            <Select key={label}>
              <SelectTrigger className="h-9 w-[140px]"><SelectValue placeholder={label} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="a">Option A</SelectItem>
                <SelectItem value="b">Option B</SelectItem>
              </SelectContent>
            </Select>
          ))}
        </div>
      </Card>

      <Card className="mt-4 overflow-hidden rounded-xl border-border/60 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="w-10 px-4 py-3"><Checkbox /></th>
                {["JD Role", "Client", "Experience", "Budget", "Notice", "Score", "Status"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">
                    <span className="inline-flex items-center gap-1">{h}<ArrowUpDown className="h-3 w-3 opacity-60" /></span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jobDescriptions.map((j) => (
                <tr key={j.id} className="border-t border-border/60 transition-colors hover:bg-muted/40">
                  <td className="px-4 py-3"><Checkbox /></td>
                  <td className="px-4 py-3 font-medium">{j.role}</td>
                  <td className="px-4 py-3 text-muted-foreground">{j.client}</td>
                  <td className="px-4 py-3 text-muted-foreground">{j.experience}</td>
                  <td className="px-4 py-3 text-muted-foreground">{j.budget}</td>
                  <td className="px-4 py-3 text-muted-foreground">{j.notice}</td>
                  <td className="px-4 py-3"><span className="font-semibold">{j.score}</span><span className="text-muted-foreground">/100</span></td>
                  <td className="px-4 py-3"><Badge className={`rounded-full border-0 ${statusTone[j.status]}`}>{j.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-border/60 px-4 py-3 text-xs text-muted-foreground">
          <span>Showing 1–{jobDescriptions.length} of 48</span>
          <div className="flex gap-1">
            <Button variant="outline" size="sm" onClick={() => toast.info("Previous page")}>Prev</Button>
            <Button variant="outline" size="sm" onClick={() => toast.info("Next page")}>Next</Button>
          </div>
        </div>
      </Card>
    </AppShell>
  );
}
