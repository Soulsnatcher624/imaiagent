import "./globals.css";
import { Providers } from "./providers";
import AppShell from "@/components/layout/AppShell";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "IamAIgent | Automate Your Workflows with AI Agents",
  description: "AI agents for blog, social media, and workflow automation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-gray-900 transition-colors duration-300">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
