import { FadeIn } from "@/components/motion";

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <FadeIn className="mb-6 flex sm:mb-8 flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-2">
        {eyebrow && <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">{eyebrow}</p>}
        <h1 className="text-gradient text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">{title}</h1>
        {description && <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </FadeIn>
  );
}
