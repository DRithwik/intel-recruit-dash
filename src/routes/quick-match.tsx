import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Sparkles, Eye, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { recentMatches } from "@/lib/mock-data";

export const Route = createFileRoute("/quick-match")({
  head: () => ({ meta: [{ title: "Quick Match — SmartHire" }] }),
  component: QuickMatch,
});

function UploadCard({ title, subtitle }: { title: string; subtitle: string }) {
  const [hover, setHover] = useState(false);
  return (
    <Card className="rounded-xl border-border/60 p-5 shadow-soft">
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
      <Tabs defaultValue="upload" className="mt-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload">Upload File</TabsTrigger>
          <TabsTrigger value="paste">Paste Text</TabsTrigger>
        </TabsList>
        <TabsContent value="upload" className="mt-4">
          <div
            onDragOver={(e) => { e.preventDefault(); setHover(true); }}
            onDragLeave={() => setHover(false)}
            onDrop={(e) => { e.preventDefault(); setHover(false); toast.success(`${title} uploaded`); }}
            className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-10 text-center transition-colors ${
              hover ? "border-primary bg-primary/5" : "border-border bg-muted/30"
            }`}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Upload className="h-5 w-5" />
            </div>
            <div className="text-sm font-medium">Drag & drop or click to upload</div>
            <div className="text-xs text-muted-foreground">PDF, DOC, DOCX · Max 10MB</div>
            <Button variant="outline" size="sm" className="mt-2" onClick={() => toast.success(`${title} uploaded`)}>
              Browse files
            </Button>
          </div>
        </TabsContent>
        <TabsContent value="paste" className="mt-4">
          <Textarea placeholder="Paste the full text here…" className="min-h-[180px] resize-none" />
        </TabsContent>
      </Tabs>
    </Card>
  );
}

function scoreTone(s: number) {
  if (s >= 80) return { badge: "bg-[oklch(0.7_0.17_155/0.15)] text-[oklch(0.45_0.16_155)]", label: "Excellent" };
  if (s >= 60) return { badge: "bg-[oklch(0.8_0.16_85/0.18)] text-[oklch(0.45_0.15_85)]", label: "Moderate" };
  return { badge: "bg-destructive/10 text-destructive", label: "Weak" };
}

function QuickMatch() {
  const [analyzing, setAnalyzing] = useState(false);
  const onAnalyze = () => {
    setAnalyzing(true);
    toast.info("Match analysis started");
    setTimeout(() => {
      setAnalyzing(false);
      toast.success("Analysis complete", { description: "Match score: 84% · Excellent fit." });
    }, 1600);
  };
  return (
    <AppShell>
      <PageHeader
        title="Quick Match"
        subtitle="Score any resume against any JD with our AI engine in seconds."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <UploadCard title="Job Description" subtitle="The role you're hiring for." />
        <UploadCard title="Candidate Resume" subtitle="The candidate you want to evaluate." />
      </div>

      <div className="my-8 flex justify-center">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            size="lg"
            disabled={analyzing}
            onClick={onAnalyze}
            className="h-14 gap-2 rounded-xl bg-gradient-primary px-10 text-base shadow-soft"
          >
            {analyzing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
            {analyzing ? "Analyzing…" : "Analyze Match"}
          </Button>
        </motion.div>
      </div>

      <Card className="overflow-hidden rounded-xl border-border/60 shadow-soft">
        <div className="flex items-center justify-between border-b border-border/60 p-5">
          <h3 className="text-base font-semibold">Match History</h3>
          <span className="text-xs text-muted-foreground">{recentMatches.length} runs</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                {["Score", "Resume", "JD", "Date", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentMatches.map((m) => {
                const t = scoreTone(m.score);
                return (
                  <tr key={m.resume} className="border-t border-border/60 hover:bg-muted/40">
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${t.badge}`}>
                        {m.score}% · {t.label}
                      </span>
                    </td>
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><FileText className="h-4 w-4 text-muted-foreground" />{m.resume}</div></td>
                    <td className="px-4 py-3 text-muted-foreground">{m.jd}</td>
                    <td className="px-4 py-3 text-muted-foreground">{m.date}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="View match" onClick={() => toast.info(`Opening ${m.resume}`)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" aria-label="Delete match" onClick={() => toast.success("Match deleted")}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
