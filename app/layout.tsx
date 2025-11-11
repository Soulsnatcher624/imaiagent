import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/layout/WhatsAppFAB";
import { Providers } from "./providers"; // ✅ use this one only

export const metadata = {
  title: "IamAIgent | Automate Your Workflows with AI Agents",
  description: "AI agents for blog, social media, and workflow automation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {/* ✅ Wrap the entire app inside Providers */}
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
