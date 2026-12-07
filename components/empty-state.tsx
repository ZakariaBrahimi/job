import type { LucideIcon } from "lucide-react";
import { FadeIn } from "@/components/motion";

export function EmptyState({ icon: Icon, title, description, children }: { icon: LucideIcon; title: string; description: string; children?: React.ReactNode }) {
  return (
    <FadeIn className="glass relative flex flex-col items-center justify-center overflow-hidden rounded-2xl px-6 py-16 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_60%)]" />
      <div className="relative mb-5 flex size-14 items-center justify-center rounded-2xl border bg-gradient-to-br from-primary/25 to-chart-2/10 shadow-lg shadow-primary/20">
        <Icon className="size-6 text-primary" />
      </div>
      <h3 className="relative text-lg font-semibold">{title}</h3>
      <p className="relative mt-2 max-w-md text-sm text-muted-foreground">{description}</p>
      {children && <div className="relative mt-6 flex gap-2">{children}</div>}
    </FadeIn>
  );
}
