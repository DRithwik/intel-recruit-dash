import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { FileText, Users, Building2, Zap, ArrowUpRight, Plus } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { ScoreRing } from "@/components/dashboard/ScoreRing";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  kpis, jdStatus, pipeline, sourcing, topVendors,
  recentCandidates, recentMatches, initials,
} from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — SmartHire" },
      { name: "description", content: "AI-powered hiring command center: JDs, candidates, vendors and match insights at a glance." },
    ],
  }),
  component: Dashboard,
});

function scoreTone(s: number) {
  if (s >= 80) return "bg-[oklch(0.7_0.17_155/0.15)] text-[oklch(0.45_0.16_155)]";
  if (s >= 60) return "bg-[oklch(0.8_0.16_85/0.18)] text-[oklch(0.45_0.15_85)]";
  return "bg-destructive/10 text-destructive";
}

function Dashboard() {
  return (
    <AppShell>
      <PageHeader
        title="Welcome back, Riya 👋"
        subtitle="Here's what's happening across your hiring pipeline today."
        actions={
          <>
            <Button variant="outline" className="gap-2" onClick={() => toast.success("Dashboard exported as CSV")}>
              <ArrowUpRight className="h-4 w-4" />Export
            </Button>
            <Button className="gap-2" onClick={() => toast.success("New JD draft created")}>
              <Plus className="h-4 w-4" />New JD
            </Button>
          </>
        }
      />

      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Job Descriptions" value={kpis.jd.total} sub={`${kpis.jd.active} active`} icon={FileText} tone="blue" />
        <KpiCard label="Candidates" value={kpis.candidates.total.toLocaleString()} sub={`${kpis.candidates.hired} hired`} icon={Users} tone="purple" />
        <KpiCard label="Vendors" value={kpis.vendors.total} sub={`${kpis.vendors.sourced} sourced candidates`} icon={Building2} tone="orange" />
        <KpiCard label="Quick Matches" value={kpis.matches.count} sub={`Avg score ${kpis.matches.avg}`} icon={Zap} tone="green" />
      </div>

      {/* AI Scoring */}
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ScoreRing value={42} label="AVG JD Score" model="GROQ" />
        <ScoreRing value={37} label="AVG JD Score" model="QWEN" />
      </div>

      {/* JD Status + Pipeline */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="rounded-xl border-border/60 p-5 shadow-soft lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold">Job Description Status</h3>
            <span className="text-xs text-muted-foreground">{jdStatus.reduce((a, s) => a + s.count, 0)} total</span>
          </div>
          <div className="flex h-3 overflow-hidden rounded-full bg-muted">
            {jdStatus.map((s) => (
              <motion.div
                key={s.label}
                initial={{ width: 0 }} animate={{ width: `${s.pct}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={s.color}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {jdStatus.map((s) => (
              <div key={s.label} className="rounded-lg border border-border/60 p-3">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${s.color}`} />
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-lg font-semibold">{s.count}</span>
                  <span className="text-xs text-muted-foreground">{s.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="rounded-xl border-border/60 p-5 shadow-soft">
          <h3 className="mb-4 text-base font-semibold">Candidate Pipeline</h3>
          <div className="space-y-3">
            {pipeline.map((p) => (
              <div key={p.stage}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">{p.stage}</span>
                  <span className="text-muted-foreground">{p.count} · {p.pct}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }} animate={{ width: `${p.pct}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Sourcing + Top vendors */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="rounded-xl border-border/60 p-5 shadow-soft lg:col-span-2">
          <h3 className="mb-4 text-base font-semibold">Candidate Sourcing</h3>
          {(() => {
            const total = sourcing.internal + sourcing.vendor;
            const iPct = Math.round((sourcing.internal / total) * 100);
            return (
              <>
                <div className="flex h-3 overflow-hidden rounded-full bg-muted">
                  <div style={{ width: `${iPct}%` }} className="bg-primary" />
                  <div style={{ width: `${100 - iPct}%` }} className="bg-[oklch(0.72_0.18_50)]" />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-primary" /> Internal · {sourcing.internal} ({iPct}%)</div>
                  <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.72_0.18_50)]" /> Vendor · {sourcing.vendor} ({100 - iPct}%)</div>
                </div>
                <div className="mt-5 space-y-3">
                  {sourcing.vendors.map((v) => {
                    const pct = Math.round((v.count / sourcing.vendor) * 100);
                    return (
                      <div key={v.name}>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="font-medium text-foreground">{v.name}</span>
                          <span className="text-muted-foreground">{v.count} · {pct}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.7 }} className="h-full rounded-full bg-[oklch(0.72_0.18_50)]" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </Card>

        <Card className="rounded-xl border-border/60 p-5 shadow-soft">
          <h3 className="mb-4 text-base font-semibold">Top Vendors</h3>
          <ol className="space-y-2.5">
            {topVendors.map((v, i) => (
              <li key={v.name} className="flex items-center justify-between rounded-lg border border-border/60 p-2.5">
                <div className="flex items-center gap-3">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                    i === 0 ? "bg-[oklch(0.82_0.16_85)] text-[oklch(0.25_0.08_80)]" :
                    i === 1 ? "bg-muted text-foreground" :
                    i === 2 ? "bg-[oklch(0.72_0.18_50/0.18)] text-[oklch(0.4_0.16_50)]" :
                    "bg-secondary text-secondary-foreground"
                  }`}>{i + 1}</span>
                  <span className="text-sm font-medium">{v.name}</span>
                </div>
                <span className="text-sm font-semibold text-muted-foreground">{v.count}</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Recent candidates + matches */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="rounded-xl border-border/60 p-5 shadow-soft lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold">Recently Added Candidates</h3>
            <Button variant="ghost" size="sm" className="gap-1 text-primary">View all <ArrowUpRight className="h-3.5 w-3.5" /></Button>
          </div>
          <ul className="divide-y divide-border/60">
            {recentCandidates.map((c) => (
              <motion.li key={c.name + c.date} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 py-3">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">{initials(c.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{c.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{c.role} · {c.vendor}</div>
                </div>
                <Badge variant="secondary" className="rounded-full">{c.status}</Badge>
                <span className="hidden text-xs text-muted-foreground sm:inline">{c.date}</span>
              </motion.li>
            ))}
          </ul>
        </Card>

        <Card className="rounded-xl border-border/60 p-5 shadow-soft">
          <h3 className="mb-4 text-base font-semibold">Recent Quick Matches</h3>
          <div className="space-y-3">
            {recentMatches.map((m) => (
              <motion.div key={m.resume} whileHover={{ x: 2 }} className="rounded-lg border border-border/60 p-3">
                <div className="flex items-center justify-between">
                  <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${scoreTone(m.score)}`}>{m.score}%</span>
                  <span className="text-xs text-muted-foreground">{m.date}</span>
                </div>
                <div className="mt-2 truncate text-sm font-medium">{m.resume}</div>
                <div className="truncate text-xs text-muted-foreground">↔ {m.jd}</div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
