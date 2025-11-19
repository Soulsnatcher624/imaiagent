"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/layout/WhatsAppFAB";
import dynamic from "next/dynamic";

// client-only loader (this is correct location!)

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const hideLayout =
    pathname === "/signin" ||
    pathname === "/signup" ||
    pathname === "/forgot-password" ||
    pathname === "/dashboard" ||
    pathname === "/admin" ||
    pathname === "/contact" ||
    pathname.startsWith("/reset-password") ||
    pathname === "/verify";

  return (
    <>
      
      {!hideLayout && <Navbar />}
      {children}
      {!hideLayout && <Footer />}
      {!hideLayout && <WhatsAppFAB />}
    </>
  );
}
