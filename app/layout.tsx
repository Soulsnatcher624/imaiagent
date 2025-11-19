import "./globals.css";
import { Providers } from "./providers";
import AppShell from "@/components/layout/AppShell";
import { Metadata } from "next";
import LazyMotionWrapper from "@/components/motion/LazyMotionWrapper";
import PageLoader from "@/components/ui/PageLoader"; // ❗ important — normal import
import ClientOnly from "@/components/utils/ClientOnly";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "IamAIgent | Automate Your Workflows with AI Agents",
  description: "AI agents for blog, social media, and workflow automation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-gray-900 relative">
        
        <ClientOnly>
        {/* 🟣 GLOBAL LOADER — now renders BEFORE anything else */}
        <PageLoader />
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
