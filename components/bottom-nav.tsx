"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { NAV } from "@/components/nav";
import { cn } from "@/lib/utils";

const MOBILE = ["/", "/jobs", "/pipeline", "/mostaql", "/settings"];

export function BottomNav() {
  const pathname = usePathname();
  const items = NAV.filter((n) => MOBILE.includes(n.href));
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between rounded-2xl border border-border/80 bg-background/70 p-1.5 shadow-2xl shadow-black/40 backdrop-blur-2xl">
        {items.map((n) => {
          const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "relative flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[10px] font-medium transition-colors active:scale-95",
                active ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="bottom-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-b from-primary/25 to-primary/5"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <n.icon className={cn("relative size-5", active && "text-primary")} />
              <span className="relative">{n.label === "Overview" ? "Home" : n.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
