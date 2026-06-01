import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Sparkles, Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { signIn } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — SmartHire" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("riya@smarthire.ai");
  const [password, setPassword] = useState("demo1234");
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.warning("Please fill in your email and password");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      signIn(email);
      toast.success("Welcome back!", { description: "Signed in successfully." });
      navigate({ to: "/" });
    }, 700);
  };

  return (
    <div className="grid min-h-dvh w-full lg:grid-cols-2">
      {/* Left visual panel */}
      <div className="relative hidden overflow-hidden bg-sidebar text-sidebar-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(at_top_left,oklch(0.62_0.19_258/0.35),transparent_60%),radial-gradient(at_bottom_right,oklch(0.6_0.19_295/0.3),transparent_55%)]" />
        <div className="relative flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-soft">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-lg font-semibold tracking-tight">SmartHire</div>
            <div className="text-[10px] uppercase tracking-widest text-sidebar-foreground/60">Recruit OS</div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative max-w-md"
        >
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">
            Hire smarter, <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">faster.</span>
          </h2>
          <p className="mt-4 text-sm text-sidebar-foreground/70">
            AI-powered JD scoring, candidate matching and vendor analytics — all in one
            beautifully simple workspace.
          </p>
        </motion.div>
        <div className="relative grid grid-cols-3 gap-3 text-xs text-sidebar-foreground/70">
          {[
            { k: "1,280+", v: "Candidates" },
            { k: "48", v: "Open JDs" },
            { k: "92%", v: "Avg match" },
          ].map((s) => (
            <div key={s.v} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div className="text-lg font-semibold text-white">{s.k}</div>
              <div>{s.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form */}
      <div className="flex items-center justify-center bg-background p-6 sm:p-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-sm"
        >
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-soft">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-base font-semibold">SmartHire</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Sign in to your workspace</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Use any email and password to explore the demo.
          </p>

          <form className="mt-8 space-y-4" onSubmit={onSubmit}>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  className="h-11 pl-9"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <button
                  type="button"
                  onClick={() => toast.info("Password reset link sent (demo).")}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  className="h-11 pl-9"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
              <Checkbox defaultChecked /> Remember me for 30 days
            </label>
            <Button type="submit" className="h-11 w-full gap-2" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Signing in…
                </>
              ) : (
                <>
                  Sign in <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" /> OR <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="h-10"
              onClick={() => toast.info("SSO is disabled in the demo.")}
            >
              Google
            </Button>
            <Button
              variant="outline"
              className="h-10"
              onClick={() => toast.info("SSO is disabled in the demo.")}
            >
              Microsoft
            </Button>
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            New to SmartHire?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Request access
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
