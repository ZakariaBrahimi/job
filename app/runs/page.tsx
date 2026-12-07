import { CalendarClock, Mail, Send, Sparkles, Wand2 } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Stagger, StaggerItem } from "@/components/motion";
import { runs } from "@/lib/data";

export default function Runs() {
  return (
    <>
      <PageHeader eyebrow="History" title="Daily runs" description="A log of every run your agent has made: what it found, prepared and sent." />
      <Stagger className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-gradient-to-b before:from-primary/60 before:to-transparent">
        {runs.map((r, i) => (
          <StaggerItem key={r.id} className="relative flex gap-5">
            <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-background shadow-lg shadow-primary/20">
              {i === 0 ? <Sparkles className="size-4 text-primary" /> : <CalendarClock className="size-4 text-muted-foreground" />}
            </div>
            <div className="glass flex-1 rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">
                  {new Date(r.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                </p>
                {i === 0 && <Badge>Latest</Badge>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.summary}</p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { l: "Found", v: r.found, I: Sparkles },
                  { l: "Prepared", v: r.prepared, I: Wand2 },
                  { l: "Applied", v: r.applied, I: Send },
                  { l: "Emails", v: r.emailsSent, I: Mail },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl border bg-background/40 p-3">
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><s.I className="size-3.5" /> {s.l}</p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums">{s.v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {r.sources.map((s) => <Badge key={s} variant="outline">{s}</Badge>)}
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </>
  );
}
