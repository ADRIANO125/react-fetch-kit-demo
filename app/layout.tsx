import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { GlobalHeroHeader } from "@/components/Layout";

export const metadata: Metadata = {
  title: "react-fetch-kit | Demo",
  description: "Interactive demo for react-fetch-kit — batteries-included data fetching hooks for React & Next.js",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-[#0a0a0f] text-slate-200 antialiased overflow-x-hidden">
        <Providers>
          <GlobalHeroHeader />
          <div>
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
