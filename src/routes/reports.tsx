import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { pipeline, jobDescriptions } from "@/lib/mock-data";

export const Route = createFileRoute("/reports")({
  head: () => ({ meta: [{ title: "Reports — SmartHire" }] }),
  component: ReportsPage,
});

const statusTone: Record<string, string> = {
  Active: "bg-[oklch(0.7_0.17_155/0.15)] text-[oklch(0.45_0.16_155)]",
  "In Review": "bg-[oklch(0.8_0.16_85/0.18)] text-[oklch(0.45_0.15_85)]",
  Draft: "bg-muted text-foreground",
  Archived: "bg-secondary text-secondary-foreground",
};

function ReportsPage() {
  return (
    <AppShell>
      <PageHeader
        title="Reports"
        subtitle="Pipeline health, conversion and JD fill status."
        actions={<Button variant="outline" className="gap-2" onClick={() => toast.success("Report exported as CSV")}><Download className="h-4 w-4" />Export CSV</Button>}
      />

      <Card className="rounded-xl border-border/60 p-6 shadow-soft">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-base font-semibold">Candidate Pipeline Funnel</h3>
          <Button variant="ghost" size="sm" className="gap-1.5" onClick={() => toast.success("Funnel exported")}><Download className="h-3.5 w-3.5" />CSV</Button>
        </div>
        <div className="space-y-2">
          {pipeline.map((p, i) => {
            const prev = i === 0 ? p.count : pipeline[i - 1].count;
            const conv = Math.round((p.count / prev) * 100);
            return (
              <div key={p.stage} className="flex items-center gap-4">
                <div className="w-36 shrink-0 text-sm font-medium">{p.stage}</div>
                <div className="relative flex-1">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${p.pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.06 }}
                    className="flex h-10 items-center rounded-lg bg-gradient-primary px-4 text-sm font-semibold text-white"
                  >
                    {p.count}
                  </motion.div>
                </div>
                <div className="w-28 shrink-0 text-right text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{conv}%</span> conv.
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card className="mt-6 overflow-hidden rounded-xl border-border/60 shadow-soft">
        <div className="flex items-center justify-between border-b border-border/60 p-5">
          <h3 className="text-base font-semibold">JD Fill Status</h3>
          <Button variant="ghost" size="sm" className="gap-1.5" onClick={() => toast.success("JD fill status exported")}><Download className="h-3.5 w-3.5" />CSV</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                {["Role", "Client", "Status", "Days Open", "Candidates", "Top Stage"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jobDescriptions.slice(0, 10).map((j, i) => (
                <tr key={j.id} className="border-t border-border/60 hover:bg-muted/40">
                  <td className="px-4 py-3 font-medium">{j.role}</td>
                  <td className="px-4 py-3 text-muted-foreground">{j.client}</td>
                  <td className="px-4 py-3"><Badge className={`rounded-full border-0 ${statusTone[j.status]}`}>{j.status}</Badge></td>
                  <td className="px-4 py-3 text-muted-foreground">{12 + i * 3} days</td>
                  <td className="px-4 py-3">{20 + i * 7}</td>
                  <td className="px-4 py-3 text-muted-foreground">{["Screening", "Applied", "Interview", "Offer"][i % 4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
