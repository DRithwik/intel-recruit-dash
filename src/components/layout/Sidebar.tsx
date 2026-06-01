import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, FileText, Users, Zap, Building2, BarChart3, Settings, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/jobs", label: "Job Descriptions", icon: FileText },
  { to: "/candidates", label: "Candidates", icon: Users },
  { to: "/quick-match", label: "Quick Match", icon: Zap },
  { to: "/vendors", label: "Vendors", icon: Building2 },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2 px-6 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-soft">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <div className="leading-tight">
          <div className="text-base font-semibold tracking-tight">SmartHire</div>
          <div className="text-[10px] uppercase tracking-widest text-sidebar-foreground/60">Recruit OS</div>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-2">
        {items.map((item) => {
          const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary"
                />
              )}
              <item.icon className="h-4.5 w-4.5 shrink-0" size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="m-3 rounded-xl bg-sidebar-accent/50 p-4 text-xs">
        <div className="font-medium text-sidebar-foreground">AI credits</div>
        <div className="mt-1 text-sidebar-foreground/70">2,140 / 5,000 used</div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sidebar-foreground/10">
          <div className="h-full w-[42%] rounded-full bg-primary" />
        </div>
      </div>
    </aside>
  );
}
