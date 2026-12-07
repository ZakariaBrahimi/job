import type { Metadata, Viewport } from "next";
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
  appleWebApp: { capable: true, title: "JobPilot", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b14" },
    { media: "(prefers-color-scheme: light)", color: "#fafafc" },
  ],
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
