"use client";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { toast } from "sonner";
import { GripVertical } from "lucide-react";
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

  return (
    <>
      <PageHeader eyebrow="Track" title="Pipeline" description="Drag cards between columns as your applications move forward. Changes are saved in this browser." />
      <LayoutGroup>
        <div className="scrollbar-thin -mx-4 flex gap-4 overflow-x-auto px-4 pb-6 md:-mx-8 md:px-8">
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
