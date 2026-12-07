"use client";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { toast } from "sonner";
import { ChevronRight, GripVertical } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { CompanyLogo } from "@/components/job-card";
import { JobSheet } from "@/components/job-sheet";
import { COUNTRIES, STATUS_META, type Status } from "@/lib/data";
import { setStatus, useJobs } from "@/lib/store";
import { cn } from "@/lib/utils";

const COLUMNS: Status[] = ["found", "prepared", "applied", "interview", "offer", "rejected"];

export default function Pipeline() {
  const jobs = useJobs();
  const [drag, setDrag] = useState<string | null>(null);
  const [over, setOver] = useState<Status | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [mcol, setMcol] = useState<Status>("found");

  return (
    <>
      <PageHeader eyebrow="Track" title="Pipeline" description="Move applications forward as they progress. Changes are saved in this browser." />

      {/* Mobile: one column at a time, tap a card to change its status */}
      <div className="md:hidden">
        <div className="scrollbar-thin -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {COLUMNS.map((c) => {
            const n = jobs.filter((j) => j.status === c).length;
            const on = mcol === c;
            return (
              <button key={c} onClick={() => setMcol(c)} className={cn("relative flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition", on ? "border-transparent text-primary-foreground" : "text-muted-foreground")}>
                {on && <motion.span layoutId="m-col" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className={cn("relative size-2 rounded-full", STATUS_META[c].dot)} />
                <span className="relative">{STATUS_META[c].label}</span>
                <span className={cn("relative rounded-full px-1.5 text-[11px] tabular-nums", on ? "bg-black/15" : "bg-muted")}>{n}</span>
              </button>
            );
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={mcol} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="space-y-2">
            {jobs.filter((j) => j.status === mcol).map((j) => (
              <button key={j.id} onClick={() => setOpenId(j.id)} className="glass flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3 text-left active:scale-[0.98] transition">
                <CompanyLogo company={j.company} size="size-10" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{j.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{COUNTRIES[j.country].flag} {j.company}</p>
                </div>
                <ChevronRight className="size-4 text-muted-foreground" />
              </button>
            ))}
            {jobs.every((j) => j.status !== mcol) && (
              <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">Nothing here yet. Open a job and change its status to move it.</div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <LayoutGroup>
        <div className="scrollbar-thin -mx-4 hidden gap-4 md:flex overflow-x-auto px-4 pb-6 md:-mx-8 md:px-8">
          {COLUMNS.map((col, ci) => {
            const items = jobs.filter((j) => j.status === col);
            const m = STATUS_META[col];
            return (
              <motion.div
                key={col}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: ci * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOver(col);
                }}
                onDragLeave={() => setOver(null)}
                onDrop={() => {
                  if (drag) {
                    const j = jobs.find((x) => x.id === drag);
                    if (j && j.status !== col) {
                      setStatus(drag, col);
                      toast.success(`${j.company} → ${m.label}`);
                    }
                  }
                  setDrag(null);
                  setOver(null);
                }}
                className={cn(
                  "glass flex min-h-[60vh] w-72 shrink-0 flex-col rounded-2xl p-3 transition-all duration-300",
                  over === col && "scale-[1.01] border-primary/50 shadow-2xl shadow-primary/20"
                )}
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <span className={`size-2 rounded-full ${m.dot}`} /> {m.label}
                  </span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs tabular-nums text-muted-foreground">{items.length}</span>
                </div>
                <div className="flex flex-1 flex-col gap-2">
                  <AnimatePresence>
                    {items.map((j) => (
                      <motion.div
                        key={j.id}
                        layoutId={j.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: drag === j.id ? 0.4 : 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      >
                        <div
                          draggable
                          onDragStart={() => setDrag(j.id)}
                          onDragEnd={() => setDrag(null)}
                          onClick={() => setOpenId(j.id)}
                          className="group flex cursor-grab items-center gap-3 rounded-xl border bg-background/60 p-3 transition hover:border-primary/40 hover:shadow-lg active:cursor-grabbing"
                        >
                          <CompanyLogo company={j.company} size="size-8" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{j.title}</p>
                            <p className="truncate text-xs text-muted-foreground">
                              {COUNTRIES[j.country].flag} {j.company}
                            </p>
                          </div>
                          <GripVertical className="size-4 text-muted-foreground/40 opacity-0 transition group-hover:opacity-100" />
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {items.length === 0 && (
                    <div className={cn("flex flex-1 items-center justify-center rounded-xl border border-dashed text-xs text-muted-foreground transition", over === col && "border-primary/50 text-primary")}>
                      Drop here
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </LayoutGroup>
      <JobSheet job={jobs.find((j) => j.id === openId) ?? null} onOpenChange={(o) => !o && setOpenId(null)} />
    </>
  );
}
