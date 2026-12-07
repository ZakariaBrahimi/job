"use client";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      <TooltipProvider delayDuration={150}>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{ classNames: { toast: "!bg-popover/90 !backdrop-blur-xl !border-border !text-foreground !rounded-xl" } }}
        />
      </TooltipProvider>
    </ThemeProvider>
  );
}
