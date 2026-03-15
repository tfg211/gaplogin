"use client";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CyberGAP | Secure Login",
  description: "Secure access to the CyberGAP platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen bg-[#020617] text-slate-100">
        {children}
      </body>
    </html>
  );
}
