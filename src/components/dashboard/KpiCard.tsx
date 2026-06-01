import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

export function KpiCard({
  label, value, sub, icon: Icon, tone,
}: {
  label: string; value: string | number; sub: string; icon: LucideIcon;
  tone: "blue" | "purple" | "orange" | "green";
}) {
  const tones = {
    blue:   { bg: "bg-primary/10",  fg: "text-primary" },
    purple: { bg: "bg-[oklch(0.6_0.19_295/0.12)]", fg: "text-[oklch(0.55_0.2_295)]" },
    orange: { bg: "bg-[oklch(0.72_0.18_50/0.14)]", fg: "text-[oklch(0.6_0.18_50)]" },
    green:  { bg: "bg-[oklch(0.7_0.17_155/0.14)]", fg: "text-[oklch(0.5_0.16_155)]" },
  }[tone];
  return (
    <motion.div whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 300, damping: 24 }}>
      <Card className="flex items-start justify-between gap-3 rounded-xl border-border/60 p-5 shadow-soft">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{value}</div>
          <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones.bg}`}>
          <Icon className={`h-5 w-5 ${tones.fg}`} />
        </div>
      </Card>
    </motion.div>
  );
}
