"use client";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { LayoutGrid, List, SearchX, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { JobCard, CompanyLogo } from "@/components/job-card";
import { JobSheet } from "@/components/job-sheet";
import { StatusBadge } from "@/components/status-badge";
import { EmptyState } from "@/components/empty-state";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { COUNTRIES, STATUS_META, type CountryCode, type Status } from "@/lib/data";
import { useJobs } from "@/lib/store";
import { cn } from "@/lib/utils";

export function JobsView() {
  const jobs = useJobs();
  const router = useRouter();
  const params = useSearchParams();
  const openId = params.get("open");
  const [q, setQ] = useState("");
  const [country, setCountry] = useState<"all" | CountryCode>("all");
  const [status, setStatusF] = useState<"all" | Status>("all");
  const [seniority, setSeniority] = useState("all");
  const [view, setView] = useState<"grid" | "list">("grid");

  const presentCountries = useMemo(() => [...new Set(jobs.map((j) => j.country))], [jobs]);
  const filtered = useMemo(
    () =>
      jobs.filter(
        (j) =>
          (country === "all" || j.country === country) &&
          (status === "all" || j.status === status) &&
          (seniority === "all" || j.seniority === seniority) &&
          (!q || `${j.title} ${j.company} ${j.city} ${j.tags.join(" ")}`.toLowerCase().includes(q.toLowerCase()))
      ),
    [jobs, q, country, status, seniority]
  );
  const active = jobs.find((j) => j.id === openId) ?? null;
  const open = (id: string | null) => router.replace(id ? `/jobs?open=${id}` : "/jobs", { scroll: false });

  return (
    <>
      <PageHeader eyebrow="Discover" title="Jobs" description={`${jobs.length} Product Management roles across the Gulf & Levant, collected by your daily agent.`} />

      <div className="glass z-20 mb-6 flex flex-col gap-3 rounded-2xl p-3 md:sticky md:top-20 md:flex-row md:items-center">
        <div className="flex flex-1 items-center gap-2">
          <SlidersHorizontal className="ml-1 size-4 text-muted-foreground" />
          <Input placeholder="Filter by title, company, tag…" value={q} onChange={(e) => setQ(e.target.value)} className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
        </div>
        <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap">
          <Select value={country} onValueChange={(v) => setCountry(v as typeof country)}>
            <SelectTrigger className="w-full sm:w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">🌍 All countries</SelectItem>
              {presentCountries.map((c) => (
                <SelectItem key={c} value={c}>{COUNTRIES[c].flag} {COUNTRIES[c].name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={seniority} onValueChange={setSeniority}>
            <SelectTrigger className="w-full sm:w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All levels</SelectItem>
              {["Associate", "Mid", "Senior", "Lead"].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={(v) => setStatusF(v as typeof status)}>
            <SelectTrigger className="w-full sm:w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {(Object.keys(STATUS_META) as Status[]).map((s) => <SelectItem key={s} value={s}>{STATUS_META[s].label}</SelectItem>)}
            </SelectContent>
          </Select>
          <div className="flex w-fit justify-self-end rounded-lg bg-muted p-1">
            {(["grid", "list"] as const).map((v) => (
              <button key={v} onClick={() => setView(v)} className={cn("relative cursor-pointer rounded-md p-1.5", view === v ? "text-foreground" : "text-muted-foreground")}>
                {view === v && <motion.span layoutId="view-toggle" className="absolute inset-0 rounded-md bg-background shadow-sm" />}
                {v === "grid" ? <LayoutGrid className="relative size-4" /> : <List className="relative size-4" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={SearchX} title="No jobs match" description="Try clearing a filter or searching for something broader.">
          <Button variant="outline" onClick={() => { setQ(""); setCountry("all"); setStatusF("all"); setSeniority("all"); }}>Clear filters</Button>
        </EmptyState>
      ) : view === "grid" ? (
        <motion.div layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((j) => <JobCard key={j.id} job={j} onOpen={() => open(j.id)} />)}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div layout className="glass overflow-hidden rounded-2xl">
          <AnimatePresence mode="popLayout">
            {filtered.map((j, i) => (
              <motion.button
                layout
                key={j.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0, transition: { delay: i * 0.02 } }}
                exit={{ opacity: 0 }}
                onClick={() => open(j.id)}
                className="flex w-full cursor-pointer items-center gap-4 border-b border-border/60 px-4 py-3 text-left transition last:border-0 hover:bg-accent/40"
              >
                <CompanyLogo company={j.company} size="size-9" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{j.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{j.company}</p>
                </div>
                <span className="hidden w-36 truncate text-sm text-muted-foreground md:block">{COUNTRIES[j.country].flag} {j.city}</span>
                <span className="hidden w-24 text-sm text-muted-foreground lg:block">{j.platform}</span>
                <StatusBadge status={j.status} />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <JobSheet job={active} onOpenChange={(o) => !o && open(null)} />
    </>
  );
}
