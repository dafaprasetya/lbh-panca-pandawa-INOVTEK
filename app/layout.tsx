import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono, Lora } from "next/font/google";
import "./globals.css";
import { theme } from "@/config/theme.config";
import { siteConfig } from "@/config/site.config";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import AOSInit from "@/components/ui/AOSInit";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteConfig.company.name,
  description: siteConfig.company.shortProfile,
  icons: { icon: siteConfig.company.logoUrl },
};

const themeVars = {
  "--primary": theme.primary,
  "--secondary": theme.secondary,
  "--accent": theme.accent,
  "--background": theme.background,
  "--text": theme.text,
  "--muted": theme.muted,
} as CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      style={themeVars}
      className={`${geistSans.variable} ${geistMono.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-text">
        <AOSInit />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
