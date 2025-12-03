// app/layout.tsx
import "./globals.css";
import { Providers } from "./providers";
import AppShell from "@/components/layout/AppShell";
import { Metadata } from "next";
import LazyMotionWrapper from "@/components/motion/LazyMotionWrapper";
import ClientOnly from "@/components/utils/ClientOnly";
import { Toaster } from "react-hot-toast";
import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "IamAIgent | Automate Your Workflows with AI Agents",
  description: "AI agents for blog, social media, and workflow automation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.className} bg-white text-gray-900 relative`}>
        <ClientOnly>
          {/* 🟣 GLOBAL LOADER — now renders BEFORE anything else */}
          <Toaster position="top-center" />
        </ClientOnly>

        <Providers>
          <LazyMotionWrapper>
            <AppShell>{children}</AppShell>
          </LazyMotionWrapper>
        </Providers>
      </body>
    </html>
  );
}
