import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense, ViewTransition } from "react";
import SystemClock from "@/components/shell/SystemClock";
import CommandPalette from "@/components/shell/CommandPalette";
import CursorAura from "@/components/shell/CursorAura";
import ToastProvider from "@/components/shell/ToastProvider";
import DemoBanner from "@/components/shell/DemoBanner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "slate.",
  description: "Fatigue-aware execution operating system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ToastProvider>
          <CursorAura />
          <SystemClock />
          <Suspense fallback={null}><DemoBanner /></Suspense>
          <Suspense fallback={null}><CommandPalette /></Suspense>
          <Suspense fallback={null}>
            <ViewTransition>{children}</ViewTransition>
          </Suspense>
        </ToastProvider>
      </body>
    </html>
  );
}
