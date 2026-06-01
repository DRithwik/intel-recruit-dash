import { createFileRoute } from "@tanstack/react-router";
import { Settings as SettingsIcon } from "lucide-react";
import { motion } from "framer-motion";
import { AppShell } from "@/components/layout/AppShell";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — SmartHire" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <AppShell>
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 16 }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10"
          >
            <SettingsIcon className="h-12 w-12 text-primary" />
          </motion.div>
          <h2 className="mt-6 text-2xl font-semibold tracking-tight">Settings</h2>
          <p className="mt-2 text-sm text-muted-foreground">Stay tuned — under development.</p>
        </div>
      </div>
    </AppShell>
  );
}
