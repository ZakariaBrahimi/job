"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Bot, Globe2, Mail, Upload, UserRound } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { FadeIn } from "@/components/motion";
import { COUNTRIES, profile, type CountryCode } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Settings() {
  const [countries, setCountries] = useState<CountryCode[]>(profile.countries);
  const [auto, setAuto] = useState(profile.emailMode === "auto");
  const [remote, setRemote] = useState(profile.remote);
  const save = () => toast.success("Preferences noted", { description: "Tell Claude in your session to apply them to the agent." });

  return (
    <>
      <PageHeader eyebrow="Configure" title="Settings" description="How your agent searches, prepares and applies." actions={<Button onClick={save}>Save changes</Button>} />
      <div className="grid gap-4 lg:grid-cols-2">
        <FadeIn delay={0.05}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><UserRound className="size-4 text-primary" /> Profile</CardTitle>
              <CardDescription>Used to tailor every letter and answer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Name</Label><Input defaultValue={profile.name} /></div>
              <div className="space-y-2"><Label>Headline</Label><Input defaultValue={profile.headline} /></div>
              <div className="flex items-center justify-between rounded-xl border border-dashed p-4">
                <div>
                  <p className="text-sm font-medium">CV</p>
                  <p className="text-xs text-muted-foreground">{profile.cvUploaded ? "Added · see the Resume page" : "Not added yet: send it to Claude in your session"}</p>
                </div>
                <Button variant="outline" size="sm" asChild><a href="/resume"><Upload /> View</a></Button>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn delay={0.1}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Globe2 className="size-4 text-primary" /> Target countries</CardTitle>
              <CardDescription>Gulf & Levant. Maghreb, Egypt, Sudan, Libya and Iraq are excluded.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {(Object.keys(COUNTRIES) as CountryCode[]).map((c) => {
                const on = countries.includes(c);
                return (
                  <button
                    key={c}
                    onClick={() => setCountries(on ? countries.filter((x) => x !== c) : [...countries, c])}
                    className={cn(
                      "cursor-pointer rounded-xl border px-3 py-2 text-sm transition duration-200 active:scale-95",
                      on ? "border-primary/50 bg-primary/15 text-foreground shadow-md shadow-primary/10" : "text-muted-foreground hover:border-primary/30"
                    )}
                  >
                    {COUNTRIES[c].flag} {COUNTRIES[c].name}
                  </button>
                );
              })}
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn delay={0.12}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Bot className="size-4 text-primary" /> Roles searched</CardTitle>
              <CardDescription>Product, Agile and ClickUp roles the daily run looks for</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {(profile.roles ?? []).map((r) => (
                <span key={r} className="rounded-xl border border-primary/50 bg-primary/15 px-3 py-2 text-sm">{r}</span>
              ))}
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn delay={0.15}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Bot className="size-4 text-primary" /> Agent</CardTitle>
              <CardDescription>When and how the daily run works</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2"><Label>Run time</Label><Input type="time" defaultValue={profile.runTime} /></div>
                <div className="space-y-2"><Label>Timezone</Label><Input defaultValue={profile.timezone} /></div>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium">Include remote roles</p><p className="text-xs text-muted-foreground">Remote jobs open to MENA candidates</p></div>
                <Switch checked={remote} onCheckedChange={setRemote} />
              </div>
            </CardContent>
          </Card>
        </FadeIn>
        <FadeIn delay={0.2}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Mail className="size-4 text-primary" /> Email applications</CardTitle>
              <CardDescription>Sent from your Gmail when a posting lists an address</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Send automatically</p>
                  <p className="text-xs text-muted-foreground">{auto ? "Emails go out without review" : "Saved as Gmail drafts for your approval"}</p>
                </div>
                <Switch checked={auto} onCheckedChange={setAuto} />
              </div>
              <Separator />
              <p className="text-xs text-muted-foreground">LinkedIn and Mostaql are never submitted automatically. You get the prepared answers and submit them yourself.</p>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </>
  );
}
