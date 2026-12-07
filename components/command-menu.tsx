"use client";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BriefcaseBusiness, ExternalLink, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { NAV } from "@/components/nav";
import { COUNTRIES, jobs } from "@/lib/data";

export function useCommandMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);
  return { open, setOpen };
}

const item =
  "flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground data-[selected=true]:bg-accent data-[selected=true]:text-foreground transition-colors";

export function CommandMenu({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const go = (fn: () => void) => {
    setOpen(false);
    fn();
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogTitle className="sr-only">Command menu</DialogTitle>
        <Command className="flex flex-col">
          <div className="flex items-center gap-3 border-b px-4">
            <Search className="size-4 text-muted-foreground" />
            <Command.Input placeholder="Search jobs, companies, pages…" className="h-14 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            <kbd className="rounded border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">ESC</kbd>
          </div>
          <Command.List className="scrollbar-thin max-h-[360px] overflow-y-auto p-2">
            <Command.Empty className="py-10 text-center text-sm text-muted-foreground">No results.</Command.Empty>
            <Command.Group heading="Pages" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground">
              {NAV.map((n) => (
                <Command.Item key={n.href} value={n.label} onSelect={() => go(() => router.push(n.href))} className={item}>
                  <n.icon className="size-4" /> {n.label}
                </Command.Item>
              ))}
              <Command.Item value="toggle theme" onSelect={() => go(() => setTheme(theme === "dark" ? "light" : "dark"))} className={item}>
                {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />} Toggle theme
              </Command.Item>
            </Command.Group>
            <Command.Group heading="Jobs" className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground">
              {jobs.map((j) => (
                <Command.Item key={j.id} value={`${j.title} ${j.company} ${j.city}`} onSelect={() => go(() => router.push(`/jobs?open=${j.id}`))} className={item}>
                  <BriefcaseBusiness className="size-4" />
                  <span className="flex-1 truncate">
                    {j.title} <span className="text-muted-foreground">· {j.company}</span>
                  </span>
                  <span>{COUNTRIES[j.country].flag}</span>
                  <ExternalLink className="size-3 opacity-40" />
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
