import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/layout/WhatsAppFAB";
import { Providers } from "./providers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "IamAIgent | Automate Your Workflows with AI Agents",
  description: "AI agents for blog, social media, and workflow automation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="bg-white text-gray-900 transition-colors duration-300"
        suppressHydrationWarning
      >
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <WhatsAppFAB />
        </Providers>
      </body>
    </html>
  );
}
