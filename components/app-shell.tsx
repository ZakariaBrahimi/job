"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Menu, Moon, Search, Sparkles, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { NAV } from "@/components/nav";
import { BottomNav } from "@/components/bottom-nav";
import { CommandMenu, useCommandMenu } from "@/components/command-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { profile, runs } from "@/lib/data";
import { useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {NAV.map((n) => {
        const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={onNavigate}
            className={cn(
              "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <n.icon className={cn("relative size-4", active && "text-primary")} />
            <span className="relative">{n.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-3 px-2">
      <div className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-chart-2 shadow-lg shadow-primary/40">
        <Sparkles className="size-4 text-white" />
      </div>
      <div className="leading-tight">
        <p className="text-sm font-semibold tracking-tight">JobPilot</p>
        <p className="text-[11px] text-muted-foreground">MENA · Product</p>
      </div>
    </Link>
  );
}

function AgentStatus() {
  const last = runs[0];
  const ready = profile.scheduled;
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-2">
        <span className="relative flex size-2.5">
          <span className={cn("absolute inline-flex size-full animate-ping rounded-full opacity-60", ready ? "bg-emerald-400" : "bg-amber-400")} />
          <span className={cn("relative inline-flex size-2.5 rounded-full", ready ? "bg-emerald-400" : "bg-amber-400")} />
        </span>
        <p className="text-xs font-medium">{ready ? "Agent scheduled" : profile.cvUploaded ? "CV added · schedule pending" : "Setup pending · add CV"}</p>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {ready ? "Daily" : "Planned daily"} at {profile.runTime} · {profile.timezone}
      </p>
      {last && <p className="mt-1 text-xs text-muted-foreground">Last run {new Date(last.date).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</p>}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { open, setOpen } = useCommandMenu();
  const [mobile, setMobile] = useState(false);
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  return (
    <div className="flex min-h-dvh overflow-x-clip">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col justify-between border-r border-border/60 bg-background/30 p-4 backdrop-blur-xl lg:flex">
        <div className="space-y-8">
          <Brand />
          <NavLinks />
        </div>
        <AgentStatus />
      </aside>

      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="left" className="w-72 p-4 sm:max-w-72">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <div className="space-y-8 pt-2">
            <Brand />
            <NavLinks onNavigate={() => setMobile(false)} />
            <AgentStatus />
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border/60 bg-background/40 px-3 backdrop-blur-xl sm:h-16 sm:gap-3 md:px-8">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobile(true)}>
            <Menu />
          </Button>
          <button
            onClick={() => setOpen(true)}
            className="group flex h-9 w-full max-w-md cursor-pointer items-center gap-2 rounded-xl border bg-background/40 px-3 text-sm text-muted-foreground transition hover:border-primary/40 hover:bg-accent/40"
          >
            <Search className="size-4" />
            <span className="flex-1 truncate text-left">Search jobs…</span>
            <kbd className="hidden rounded border px-1.5 py-0.5 font-mono text-[10px] sm:inline">⌘K</kbd>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle theme">
              {mounted && theme === "light" ? <Moon /> : <Sun />}
            </Button>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-chart-1 to-chart-5 text-sm font-semibold text-white sm:size-9">
              {profile.name.charAt(0)}
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl min-w-0 flex-1 px-4 pt-6 pb-32 md:px-8 md:py-10 lg:pb-10">{children}</main>
      </div>
      <BottomNav />
      <CommandMenu open={open} setOpen={setOpen} />
    </div>
  );
}
