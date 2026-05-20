import type { Metadata } from "next";
import { Geist, Geist_Mono, Kanit } from "next/font/google";
import "./globals.css";
import { GridBackground, CursorGlow } from "@/components/shared/BackgroundEffects";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Naphat | Senior Fullstack Engineer & System Analyst",
  description: "Portfolio of Naphat, a Senior Fullstack Engineer specializing in enterprise systems, ERP dashboards, and scalable SaaS architectures.",
  keywords: ["Fullstack Developer", "System Analyst", "Backend Engineer", ".NET", "Next.js", "ERP Developer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} ${kanit.variable} font-sans antialiased bg-background text-foreground`}>
        <GridBackground />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
