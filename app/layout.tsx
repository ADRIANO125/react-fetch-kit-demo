import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "react-fetch-kit | Demo",
  description: "Interactive demo for react-fetch-kit — batteries-included data fetching hooks for React & Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[#0a0a0f] text-slate-200 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
