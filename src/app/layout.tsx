import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { AppHeader } from "@/components/layout/app-header";
import { ThemeProvider } from "@/components/theme/theme-provider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pathly | Your roadmap to any goal",
  description:
    "Pathly transforms goals into structured, personalized roadmaps with phases, resources, timelines, and progress tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${sora.variable} font-sans antialiased`}>
        <ThemeProvider>
          <div className="relative min-h-screen bg-bg text-text">
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
              <div className="absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand-soft/65 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-highlight/10 blur-3xl" />
              <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-brand/15 blur-3xl" />
            </div>
            <AppHeader />
            <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
