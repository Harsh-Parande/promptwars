import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Chunaav Sathi — Your Intelligent Democracy Assistant",
  description:
    "AI-powered voting assistant that simplifies democracy for every citizen. Get personalized election guidance and instant answers.",
  keywords: [
    "election",
    "voting",
    "AI",
    "guide",
    "India",
    "voter registration",
    "democracy",
    "ECI",
    "Voter ID",
  ],
  authors: [{ name: "Chunaav Sathi Team" }],
  openGraph: {
    title: "Chunaav Sathi",
    description: "Your intelligent guide to democracy — powered by Google Gemini",
    type: "website",
    siteName: "Chunaav Sathi",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chunaav Sathi",
    description: "AI-powered voting assistant — simplifying democracy for every citizen",
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#111113",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable}`}>
      <head>
        <meta name="color-scheme" content="dark" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='18' fill='%23111113'/><rect x='12' y='28' width='76' height='44' rx='6' fill='%23222'/><rect x='12' y='28' width='76' height='14' rx='6' fill='%23333'/><circle cx='32' cy='54' r='5' fill='%23f97316'/><circle cx='50' cy='54' r='5' fill='%2322c55e'/><circle cx='68' cy='54' r='5' fill='%233b82f6'/><rect x='40' y='72' width='20' height='6' rx='3' fill='%23444'/></svg>" />
      </head>
      <body className="min-h-full flex flex-col font-sans relative overflow-x-hidden bg-[#111113] text-white">

        {/* Skip Navigation Link — Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-orange-600 text-white px-4 py-2 rounded-lg z-[1000] focus:outline-none focus:ring-2 focus:ring-orange-400"
          aria-label="Skip to main content"
        >
          Skip to main content
        </a>
        <main id="main-content" role="main" aria-label="Chunaav Sathi Application" className="flex-1 relative z-10 flex flex-col min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
