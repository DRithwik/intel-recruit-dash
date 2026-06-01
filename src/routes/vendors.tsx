import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, ExternalLink, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { vendors } from "@/lib/mock-data";

export const Route = createFileRoute("/vendors")({
  head: () => ({ meta: [{ title: "Vendors — SmartHire" }] }),
  component: VendorsPage,
});

function VendorsPage() {
  return (
    <AppShell>
      <PageHeader
        title="Vendors"
        subtitle="Your network of recruitment partners."
        actions={<Button className="gap-2" onClick={() => toast.success("Vendor added")}><Plus className="h-4 w-4" />Add Vendor</Button>}
      />
      <Card className="rounded-xl border-border/60 p-4 shadow-soft">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="h-10 pl-9" placeholder="Search vendors…" />
        </div>
      </Card>
      <Card className="mt-4 overflow-hidden rounded-xl border-border/60 shadow-soft">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                {["Vendor", "Contact", "Email", "Phone", "Website"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {vendors.map((v) => (
                <tr key={v.name} className="border-t border-border/60 hover:bg-muted/40">
                  <td className="px-4 py-3 font-medium">{v.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{v.contact}</td>
                  <td className="px-4 py-3"><a className="inline-flex items-center gap-1.5 text-primary hover:underline" href={`mailto:${v.email}`}><Mail className="h-3.5 w-3.5" />{v.email}</a></td>
                  <td className="px-4 py-3 text-muted-foreground"><span className="inline-flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" />{v.phone}</span></td>
                  <td className="px-4 py-3">
                    <Button variant="outline" size="sm" className="gap-1.5" asChild>
                      <a href={`https://${v.website}`} target="_blank" rel="noreferrer">Visit <ExternalLink className="h-3.5 w-3.5" /></a>
                    </Button>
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
