"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Check, Clock, Coins, Copy, ExternalLink, FileText, HelpCircle, Users } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/motion";
import { mostaql } from "@/lib/data";
import { useCopy } from "@/lib/store";

export default function Mostaql() {
  const { copied, copy } = useCopy();
  const [closed, setClosed] = useState<string[]>([]);
  const [showClosed, setShowClosed] = useState(false);
  useEffect(() => {
    try { setClosed(JSON.parse(localStorage.getItem("jobpilot:mostaql-closed:v1") || "[]")); } catch {}
  }, []);
  const toggleClosed = (id: string) => {
    const next = closed.includes(id) ? closed.filter((x) => x !== id) : [...closed, id];
    setClosed(next);
    localStorage.setItem("jobpilot:mostaql-closed:v1", JSON.stringify(next));
  };
  const isClosed = (p: (typeof mostaql)[number]) => p.status === "skipped" || closed.includes(p.id);
  const visible = mostaql.filter((p) => showClosed || !isClosed(p));
  const hiddenCount = mostaql.length - mostaql.filter((p) => !isClosed(p)).length;
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Freelance"
        title="Mostaql proposals"
        description="Projects matched to your profile, each with a ready-to-paste proposal, a suggested price and timeline, and answers. You submit them yourself; nothing is sent automatically."
      />
      {hiddenCount > 0 && (
        <div className="mb-4 flex items-center gap-3 text-sm text-muted-foreground">
          <span>{hiddenCount} closed project{hiddenCount > 1 ? "s" : ""} hidden</span>
          <Button size="sm" variant="ghost" onClick={() => setShowClosed(!showClosed)}>{showClosed ? "Hide closed" : "Show closed"}</Button>
        </div>
      )}
      {visible.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={mostaql.length ? "No open projects right now" : "No proposals yet"}
          description="Once your CV is added, the daily agent will list matching Mostaql projects here with an Arabic proposal, budget, duration and answers to the client's questions, ready for you to copy."
        />
      ) : (
        <Stagger className="space-y-4">
          {visible.map((p) => {
            const open = openId === p.id;
            return (
              <StaggerItem key={p.id}>
                <Card>
                  <CardHeader className="cursor-pointer" onClick={() => setOpenId(open ? null : p.id)}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <CardTitle dir="auto" className="text-lg leading-snug">{p.title}</CardTitle>
                        <div className="flex flex-wrap gap-1.5">
                          <Badge variant="secondary">{p.category}</Badge>
                          <Badge variant="outline"><Coins /> {p.budgetMax ? `$${p.budgetMin}–${p.budgetMax}` : "Budget: see page"}</Badge>
                          {p.proposals != null && <Badge variant="outline"><Users /> {p.proposals} proposals</Badge>}
                          <Badge variant="success">{p.match}% match</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-semibold text-gradient">${p.suggestedPrice}</p>
                        <p className="flex items-center justify-end gap-1 text-xs text-muted-foreground"><Clock className="size-3" /> {p.suggestedDays} days</p>
                      </div>
                    </div>
                  </CardHeader>
                  <motion.div initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <CardContent className="space-y-4">
                      {p.note && <p className="text-xs text-muted-foreground">{p.note}</p>}
                      <div className="flex flex-wrap gap-2">
                        <Button size="sm" variant="outline" asChild><a href={p.url} target="_blank" rel="noreferrer"><ExternalLink /> Open on Mostaql</a></Button>
                        <Button size="sm" variant={isClosed(p) ? "secondary" : "ghost"} onClick={() => toggleClosed(p.id)}>{isClosed(p) ? "Reopen" : "Mark closed"}</Button>
                      </div>
                      <div className="relative rounded-xl border bg-background/40 p-4">
                        <Button size="sm" variant="ghost" className="absolute top-2 left-2" onClick={() => copy(p.proposal, p.id)}>
                          {copied === p.id ? <Check /> : <Copy />}
                        </Button>
                        <p dir="auto" className="text-sm leading-loose whitespace-pre-wrap">{p.proposal}</p>
                      </div>
                      {p.answers.map((qa, i) => (
                        <div key={i} className="rounded-xl border bg-background/40 p-4" dir="auto">
                          <p className="text-sm font-medium">{qa.q}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{qa.a}</p>
                        </div>
                      ))}
                      {p.questionsForClient.length > 0 && (
                        <div className="rounded-xl border border-dashed p-4" dir="auto">
                          <p className="mb-2 flex items-center gap-2 text-sm font-medium"><HelpCircle className="size-4 text-primary" /> Ask the client</p>
                          <ul className="list-disc space-y-1 ps-5 text-sm text-muted-foreground">
                            {p.questionsForClient.map((q) => <li key={q}>{q}</li>)}
                          </ul>
                        </div>
                      )}
                      <Button asChild>
                        <a href={p.url} target="_blank" rel="noreferrer">Open on Mostaql <ExternalLink /></a>
                      </Button>
                    </CardContent>
                  </motion.div>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
      )}
    </>
  );
}
