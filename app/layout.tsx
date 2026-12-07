import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "@/components/providers";
import { AppShell } from "@/components/app-shell";
import { Aurora } from "@/components/aurora";

export const metadata: Metadata = {
  title: "JobPilot · MENA Product Jobs",
  description: "Daily AI job hunting for Product Management roles across the Gulf and Levant.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">
        <Providers>
          <Aurora />
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
