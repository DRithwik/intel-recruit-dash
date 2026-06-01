import { motion } from "framer-motion";

export function ScoreRing({ value, label, model }: { value: number; label: string; model: string }) {
  const size = 140;
  const stroke = 12;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const tone = value >= 75 ? "oklch(0.7 0.17 155)" : value >= 50 ? "oklch(0.8 0.16 85)" : "oklch(0.62 0.22 25)";
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-border/60 bg-card p-5 shadow-soft">
      <div className="flex w-full items-center justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-0.5 text-sm font-semibold text-foreground">{model}</div>
        </div>
        <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">Low</span>
      </div>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size/2} cy={size/2} r={r} stroke="oklch(0.93 0.01 255)" strokeWidth={stroke} fill="none" />
          <motion.circle
            cx={size/2} cy={size/2} r={r} stroke={tone} strokeWidth={stroke} fill="none"
            strokeDasharray={c} strokeLinecap="round"
            initial={{ strokeDashoffset: c }}
            animate={{ strokeDashoffset: c - (c * value) / 100 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-2xl font-semibold text-foreground">{value}</div>
          <div className="text-xs text-muted-foreground">/ 100</div>
        </div>
      </div>
    </div>
  );
}
