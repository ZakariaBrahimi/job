"use client";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Check, Copy, ExternalLink, FileText, MessageSquareQuote, Wand2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CompanyLogo } from "@/components/job-card";
import { STATUS_META, COUNTRIES, type Job, type Status } from "@/lib/data";
import { setStatus, useCopy } from "@/lib/store";
import { cn } from "@/lib/utils";

const FLOW: Status[] = ["found", "prepared", "applied", "interview", "offer", "rejected", "skipped"];

export function JobSheet({ job, onOpenChange }: { job: Job | null; onOpenChange: (o: boolean) => void }) {
  const { copied, copy } = useCopy();
  return (
    <Sheet open={!!job} onOpenChange={onOpenChange}>
      <SheetContent>
        {job && (
          <>
            <SheetHeader className="pt-[max(1.5rem,env(safe-area-inset-top))]">
              <div className="flex items-center gap-4 pr-8">
                <CompanyLogo company={job.company} size="size-14" />
                <div className="min-w-0">
                  <SheetTitle className="text-xl leading-tight">{job.title}</SheetTitle>
                  <SheetDescription>
                    {job.company} · {COUNTRIES[job.country].flag} {job.city}
                  </SheetDescription>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {job.match != null && <Badge variant={job.match >= 75 ? "success" : job.match >= 65 ? "info" : "outline"}>{job.match}% match</Badge>}
                <Badge variant="outline">{job.seniority}</Badge>
                <Badge variant="outline">{job.platform}</Badge>
                {job.salary && <Badge variant="success">{job.salary}</Badge>}
                {job.tags.map((t) => (
                  <Badge key={t} variant="secondary">
                    {t}
                  </Badge>
                ))}
              </div>
              {job.note && <p className="mt-2 text-sm text-muted-foreground">{job.note}</p>}
            </SheetHeader>

            <div className="px-6">
              <p className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">Status</p>
              <div className="scrollbar-thin -mx-6 flex gap-1.5 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
                {FLOW.map((s) => {
                  const active = job.status === s;
                  return (
                    <button
                      key={s}
                      onClick={() => {
                        setStatus(job.id, s);
                        toast.success(`Moved to ${STATUS_META[s].label}`, { description: `${job.title} · ${job.company}` });
                      }}
                      className={cn(
                        "relative shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition",
                        active ? "border-transparent text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:border-primary/40"
                      )}
                    >
                      {active && <motion.span layoutId="status-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                      <span className="relative">{STATUS_META[s].label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Tabs defaultValue="letter" className="min-h-0 flex-1 px-6">
              <TabsList className="w-full">
                <TabsTrigger value="letter">
                  <FileText /> Cover letter
                </TabsTrigger>
                <TabsTrigger value="answers">
                  <MessageSquareQuote /> Answers
                </TabsTrigger>
              </TabsList>
              <ScrollArea className="h-[calc(100dvh-24rem)] min-h-48">
                <TabsContent value="letter">
                  {job.coverLetter ? (
                    <div className="relative rounded-xl border bg-background/40 p-4">
                      <Button size="sm" variant="ghost" className="absolute top-2 right-2" onClick={() => copy(job.coverLetter!, "letter")}>
                        {copied === "letter" ? <Check /> : <Copy />}
                      </Button>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{job.coverLetter}</p>
                    </div>
                  ) : (
                    <Pending />
                  )}
                </TabsContent>
                <TabsContent value="answers" className="space-y-3">
                  {job.answers.length ? (
                    job.answers.map((qa, i) => (
                      <div key={i} className="rounded-xl border bg-background/40 p-4">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium">{qa.q}</p>
                          <Button size="sm" variant="ghost" onClick={() => copy(qa.a, `a${i}`)}>
                            {copied === `a${i}` ? <Check /> : <Copy />}
                          </Button>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{qa.a}</p>
                      </div>
                    ))
                  ) : (
                    <Pending />
                  )}
                </TabsContent>
              </ScrollArea>
            </Tabs>

            <div className="flex gap-2 border-t p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <Button asChild className="flex-1">
                <a href={job.url} target="_blank" rel="noreferrer">
                  Open posting <ExternalLink />
                </a>
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setStatus(job.id, "applied");
                  toast.success("Marked as applied 🎉");
                }}
              >
                <Check /> Mark applied
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Pending() {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed p-8 text-center">
      <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-primary/15">
        <Wand2 className="size-5 text-primary" />
      </div>
      <p className="text-sm font-medium">Waiting for your CV</p>
      <p className="mt-1 max-w-xs text-xs text-muted-foreground">The agent writes a tailored cover letter and screening answers for this role once your CV is added.</p>
    </div>
  );
}
