"use client";
import { motion } from "motion/react";
import { ArrowUpRight, CalendarDays, Mail, MousePointerClick, Network, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/motion";
import { StatusBadge } from "@/components/status-badge";
import { COUNTRIES, type Job } from "@/lib/data";

const methodIcon = { email: Mail, form: MousePointerClick, linkedin: Network, portal: Globe };

export function companyInitials(c: string) {
  return c.replace(/\(.*?\)/g, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
}

const hues = ["from-violet-500 to-fuchsia-500", "from-sky-500 to-cyan-400", "from-emerald-500 to-teal-400", "from-amber-500 to-orange-500", "from-rose-500 to-pink-500", "from-indigo-500 to-blue-500"];
export function hueFor(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return hues[h % hues.length];
}

export function CompanyLogo({ company, size = "size-11" }: { company: string; size?: string }) {
  return (
    <div className={`flex ${size} shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${hueFor(company)} text-sm font-semibold text-white shadow-lg`}>
      {companyInitials(company)}
    </div>
  );
}

export function JobCard({ job, onOpen }: { job: Job; onOpen: () => void }) {
  const M = methodIcon[job.applyMethod];
  const c = COUNTRIES[job.country];
  return (
    <motion.div layout className="h-full min-w-0" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
      <SpotlightCard className="h-full">
        <button
          onClick={onOpen}
          className="glass flex h-full w-full min-w-0 cursor-pointer flex-col gap-4 rounded-2xl p-4 sm:p-5 text-left transition duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10"
        >
          <div className="flex items-start gap-3">
            <CompanyLogo company={job.company} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold leading-snug">{job.title}</p>
              <p className="truncate text-sm text-muted-foreground">{job.company}</p>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {job.match != null && <Badge variant={job.match >= 75 ? "success" : job.match >= 65 ? "info" : "outline"}>{job.match}% match</Badge>}
            <Badge variant="outline">
              {c.flag} {job.city}
            </Badge>
            <Badge variant="outline">{job.seniority}</Badge>
            {job.tags.slice(0, 2).map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>
          {job.salary && <p className="text-sm font-medium text-emerald-500 dark:text-emerald-400">{job.salary}</p>}
          <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <M className="size-3.5" /> {job.platform}
            </span>
            <span className="flex items-center gap-3">
              {job.postedAt && (
                <span className="flex items-center gap-1">
                  <CalendarDays className="size-3.5" />
                  {new Date(job.postedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                </span>
              )}
              <StatusBadge status={job.status} />
            </span>
          </div>
        </button>
      </SpotlightCard>
    </motion.div>
  );
}
