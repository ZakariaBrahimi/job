"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, BriefcaseBusiness, CheckCircle2, Circle, Clock, Mail, Send, Sparkles, Trophy, Upload, Wand2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AnimatedNumber, FadeIn, SpotlightCard, Stagger, StaggerItem } from "@/components/motion";
import { CompanyLogo } from "@/components/job-card";
import { StatusBadge } from "@/components/status-badge";
import { COUNTRIES, PIPELINE, STATUS_META, profile, runs } from "@/lib/data";
import { useJobs, useMounted } from "@/lib/store";

const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

function ChartTip({ active, payload }: { active?: boolean; payload?: { name: string; value: number; payload: { name: string } }[] }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-popover/95 px-3 py-2 text-xs shadow-xl backdrop-blur">
      <p className="font-medium">{payload[0].payload.name}</p>
      <p className="text-muted-foreground">{payload[0].value} roles</p>
    </div>
  );
}

export default function Overview() {
  const jobs = useJobs();
  const mounted = useMounted();
  const count = (s: string) => jobs.filter((j) => j.status === s).length;
  const applied = jobs.filter((j) => ["applied", "interview", "offer", "rejected"].includes(j.status)).length;

  const stats = [
    { label: "Jobs found", value: jobs.length, icon: BriefcaseBusiness, hint: `${runs[0]?.found ?? 0} in last run`, tone: "from-violet-500/30" },
    { label: "Prepared", value: count("prepared"), icon: Wand2, hint: "Letters & answers ready", tone: "from-sky-500/30" },
    { label: "Applied", value: applied, icon: Send, hint: "Across all platforms", tone: "from-fuchsia-500/30" },
    { label: "Interviews", value: count("interview") + count("offer"), icon: Trophy, hint: "Keep going 💪", tone: "from-amber-500/30" },
  ];

  const byCountry = Object.entries(
    jobs.reduce<Record<string, number>>((a, j) => ((a[j.country] = (a[j.country] || 0) + 1), a), {})
  )
    .map(([c, v]) => ({ name: `${COUNTRIES[c as keyof typeof COUNTRIES].flag} ${COUNTRIES[c as keyof typeof COUNTRIES].name}`, value: v }))
    .sort((a, b) => b.value - a.value);
  const byPlatform = Object.entries(jobs.reduce<Record<string, number>>((a, j) => ((a[j.platform] = (a[j.platform] || 0) + 1), a), {}))
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const setup = [
    { done: true, label: "Target countries set", desc: "Gulf + Levant", icon: CheckCircle2 },
    { done: profile.cvUploaded, label: "Upload your CV", desc: "Needed to tailor letters & answers", icon: Upload },
    { done: false, label: "Connect Gmail", desc: "To send applications by email", icon: Mail },
    { done: profile.scheduled, label: "Schedule the daily run", desc: `Every day at ${profile.runTime}`, icon: Clock },
  ];
  const setupPct = Math.round((setup.filter((s) => s.done).length / setup.length) * 100);
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-8">
      <FadeIn className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/20 via-card to-chart-2/10 p-6 sm:p-8 md:p-10">
        <div className="absolute -top-24 -right-24 size-72 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 size-72 rounded-full bg-chart-2/20 blur-3xl" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/40 px-3 py-1 text-xs backdrop-blur">
              <Sparkles className="size-3.5 text-primary" /> Your AI job agent · Gulf & Levant
            </div>
            <h1 className="text-gradient text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              {mounted ? greet : "Hello"}, {profile.name}
            </h1>
            <p className="max-w-xl text-muted-foreground">
              {jobs.length} Product Management roles found so far. Review them, apply to the best, and let the agent handle the rest every morning.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <Button asChild size="lg">
              <Link href="/jobs">
                Review jobs <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/pipeline">Pipeline</Link>
            </Button>
          </div>
        </div>
      </FadeIn>

      <Stagger className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4" delay={0.1}>
        {stats.map((s) => (
          <StaggerItem key={s.label}>
            <SpotlightCard>
              <Card className="relative overflow-hidden">
                <div className={`absolute -top-12 -right-12 size-36 rounded-full bg-gradient-to-br ${s.tone} to-transparent blur-2xl`} />
                <CardHeader className="relative flex-row items-center justify-between px-4 sm:px-5">
                  <CardDescription className="text-xs sm:text-sm">{s.label}</CardDescription>
                  <div className="flex size-8 sm:size-9 items-center justify-center rounded-xl border bg-background/50">
                    <s.icon className="size-4 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="relative px-4 sm:px-5">
                  <AnimatedNumber value={s.value} className="text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums" />
                  <p className="mt-1 truncate text-[11px] text-muted-foreground sm:text-xs">{s.hint}</p>
                </CardContent>
              </Card>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="grid gap-4 lg:grid-cols-5">
        <FadeIn delay={0.2} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Roles by country</CardTitle>
              <CardDescription>Where the opportunities are right now</CardDescription>
            </CardHeader>
            <CardContent className="h-64">
              {mounted && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byCountry} layout="vertical" margin={{ left: 10, right: 20 }}>
                    <defs>
                      <linearGradient id="bar" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor="var(--chart-1)" />
                        <stop offset="100%" stopColor="var(--chart-2)" />
                      </linearGradient>
                    </defs>
                    <XAxis type="number" hide allowDecimals={false} />
                    <YAxis type="category" dataKey="name" width={110} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                    <Tooltip cursor={{ fill: "color-mix(in oklch, var(--primary) 8%, transparent)" }} content={<ChartTip />} />
                    <Bar dataKey="value" fill="url(#bar)" radius={[0, 8, 8, 0]} barSize={22} animationDuration={1200} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn delay={0.28} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Sources</CardTitle>
              <CardDescription>Platforms the agent found roles on</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4 sm:flex-row">
              <div className="relative size-40 shrink-0">
                {mounted && (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={byPlatform} dataKey="value" innerRadius={52} outerRadius={72} paddingAngle={3} stroke="none" animationDuration={1200}>
                        {byPlatform.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip content={<ChartTip />} />
                    </PieChart>
                  </ResponsiveContainer>
                )}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-semibold">{byPlatform.length}</span>
                  <span className="text-[11px] text-muted-foreground">sources</span>
                </div>
              </div>
              <ul className="w-full flex-1 space-y-2 text-sm">
                {byPlatform.map((p, i) => (
                  <li key={p.name} className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="flex-1 truncate text-muted-foreground">{p.name}</span>
                    <span className="font-medium tabular-nums">{p.value}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <FadeIn delay={0.32} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Get the agent running</CardTitle>
              <CardDescription>{setupPct}% complete</CardDescription>
              <Progress value={setupPct} className="mt-2" />
            </CardHeader>
            <CardContent className="space-y-1">
              {setup.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.08 }} className="flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-accent/40">
                  {s.done ? <CheckCircle2 className="size-5 text-emerald-400" /> : <Circle className="size-5 text-muted-foreground/50" />}
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${s.done ? "text-muted-foreground line-through" : ""}`}>{s.label}</p>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn delay={0.38} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader className="flex-row items-center justify-between">
              <div className="space-y-1.5">
                <CardTitle>Pipeline</CardTitle>
                <CardDescription>From discovery to offer</CardDescription>
              </div>
              <Button asChild variant="ghost" size="sm">
                <Link href="/pipeline">
                  Open board <ArrowRight />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {PIPELINE.map((s, i) => {
                const n = count(s);
                const pct = jobs.length ? (n / jobs.length) * 100 : 0;
                return (
                  <div key={s} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2">
                        <span className={`size-2 rounded-full ${STATUS_META[s].dot}`} />
                        {STATUS_META[s].label}
                      </span>
                      <span className="tabular-nums text-muted-foreground">{n}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-chart-2"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(pct, n ? 4 : 0)}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <FadeIn delay={0.44}>
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div className="space-y-1.5">
              <CardTitle>Latest roles</CardTitle>
              <CardDescription>Freshest finds from the last run</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/jobs">
                View all <ArrowRight />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="divide-y divide-border/60">
            {jobs.slice(0, 6).map((j) => (
              <Link key={j.id} href={`/jobs?open=${j.id}`} className="-mx-2 flex items-center gap-4 rounded-xl px-2 py-3 transition hover:bg-accent/40">
                <CompanyLogo company={j.company} size="size-10" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{j.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {j.company} · {COUNTRIES[j.country].flag} {j.city}
                  </p>
                </div>
                <StatusBadge status={j.status} />
              </Link>
            ))}
          </CardContent>
        </Card>
      </FadeIn>
    </div>
  );
}
