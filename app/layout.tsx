import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Accredian Enterprise | Upskill Your Workforce at Scale",
    template: "%s | Accredian Enterprise",
  },
  description:
    "Partner with Accredian to build future-ready teams. Enterprise-grade learning solutions for L&D, HR, and business leaders across India.",
  keywords: [
    "enterprise learning", "corporate training", "upskilling",
    "L&D platform", "workforce development", "cohort learning", "Accredian",
  ],
  authors: [{ name: "Accredian" }],
  creator: "Accredian",
  openGraph: {
    title: "Accredian Enterprise | Upskill Your Workforce at Scale",
    description:
      "Structured, outcome-driven learning programs for enterprise teams. 300+ partners. 50,000+ learners trained.",
    type: "website",
    locale: "en_IN",
    siteName: "Accredian Enterprise",
  },
  twitter: {
    card: "summary_large_image",
    title: "Accredian Enterprise",
    description: "Upskill Your Workforce at Scale",
    creator: "@accredian",
  },
  icons: {
    icon: "/favico.png",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-white text-[#0A0F1E]">{children}</body>
    </html>
  );
}
