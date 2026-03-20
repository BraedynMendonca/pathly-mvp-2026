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
              <div className="absolute -top-32 left-[15%] h-[30rem] w-[30rem] rounded-full bg-brand-soft/70 blur-3xl" />
              <div className="absolute -top-24 right-[8%] h-[24rem] w-[24rem] rounded-full bg-highlight/12 blur-3xl" />
              <div className="absolute bottom-[-9rem] left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-brand/12 blur-3xl" />
            </div>
            <AppHeader />
            <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
