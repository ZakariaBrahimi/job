"use client";
import { motion } from "motion/react";
import { Award, Briefcase, Download, ExternalLink, GraduationCap, Mail, MapPin, Phone, Sparkles, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { resume } from "@/lib/resume";

function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") ? (
          <strong key={i} className="font-semibold text-foreground">{p.slice(2, -2)}</strong>
        ) : p.startsWith("*") ? (
          <em key={i}>{p.slice(1, -1)}</em>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

function Section({ icon: Icon, title, children, delay = 0 }: { icon: typeof Briefcase; title: string; children: React.ReactNode; delay?: number }) {
  return (
    <FadeIn delay={delay} className="glass rounded-2xl p-5 sm:p-7">
      <h2 className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
        <Icon className="size-4" /> {title}
      </h2>
      {children}
    </FadeIn>
  );
}

export default function Resume() {
  return (
    <div className="space-y-5">
      <FadeIn className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/20 via-card to-chart-2/10 p-6 sm:p-10">
        <div className="absolute -top-24 -right-16 size-72 rounded-full bg-primary/30 blur-3xl" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <Badge><Sparkles /> Resume</Badge>
            <h1 className="text-gradient text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{resume.name}</h1>
            <p className="text-lg font-medium text-primary">{resume.headline}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><MapPin className="size-4" /> {resume.location}</span>
              <a href={`mailto:${resume.email}`} className="flex items-center gap-1.5 hover:text-foreground"><Mail className="size-4" /> {resume.email}</a>
              <a href={`tel:${resume.phone.replace(/\s/g, "")}`} className="flex items-center gap-1.5 hover:text-foreground"><Phone className="size-4" /> {resume.phone}</a>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {resume.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="flex items-center gap-1 rounded-full border bg-background/40 px-3 py-1 text-xs text-muted-foreground transition hover:border-primary/40 hover:text-foreground">
                  {l.label} <ExternalLink className="size-3" />
                </a>
              ))}
            </div>
          </div>
          <Button asChild size="lg" className="w-full md:w-auto">
            <a href={resume.pdf} download>
              <Download /> Download PDF
            </a>
          </Button>
        </div>
      </FadeIn>

      <Section icon={Sparkles} title="Summary" delay={0.05}>
        <p className="leading-relaxed text-muted-foreground">{resume.summary}</p>
      </Section>

      <Section icon={Briefcase} title="Experience" delay={0.1}>
        <Stagger className="relative space-y-7 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-gradient-to-b before:from-primary/60 before:via-border before:to-transparent">
          {resume.experience.map((e) => (
            <StaggerItem key={e.title + e.company} className="relative pl-7">
              <span className={`absolute top-1.5 left-0 size-[11px] rounded-full border-2 ${e.current ? "border-primary bg-primary shadow-[0_0_12px] shadow-primary" : "border-border bg-background"}`} />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-semibold">
                  {e.title} <span className="text-muted-foreground">· {e.company}</span>
                </h3>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{e.dates}</span>
              </div>
              {e.sub && <p className="mt-0.5 text-sm text-muted-foreground italic">{e.sub}</p>}
              <ul className="mt-3 space-y-2">
                {e.bullets.map((b, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -6 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/70" />
                    <span><Rich text={b} /></span>
                  </motion.li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Section icon={Wrench} title="Skills" delay={0.15}>
          <div className="space-y-4">
            {resume.skills.map((s) => (
              <div key={s.label}>
                <p className="mb-2 text-sm font-medium">{s.label}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((it) => <Badge key={it} variant="secondary">{it}</Badge>)}
                </div>
              </div>
            ))}
          </div>
        </Section>
        <div className="space-y-5">
          <Section icon={Award} title="Leadership & community" delay={0.2}>
            <ul className="space-y-3 text-sm">
              {resume.leadership.map((l) => (
                <li key={l.org} className="text-muted-foreground">
                  <span className="font-medium text-foreground">{l.org}</span>, {l.role}: {l.text}
                </li>
              ))}
              <li className="text-muted-foreground">{resume.leadershipNote}</li>
            </ul>
          </Section>
          <Section icon={GraduationCap} title="Education" delay={0.25}>
            <ul className="space-y-4">
              {resume.education.map((e) => (
                <li key={e.degree} className="flex flex-col gap-1 sm:flex-row sm:justify-between">
                  <div>
                    <p className="text-sm font-medium">{e.degree}</p>
                    <p className="text-sm text-muted-foreground">{e.school}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{e.dates}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}
