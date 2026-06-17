import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import StarField from "@/components/StarField";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Celestial Architect | Global K-Saju Platform",
  description: "Discover your Saju (Four Pillars of Destiny) celestial blueprint. Calculate your Heavenly Stems, Earthly Branches, and Five Elements ratios to unlock deep insights into your personality, wealth, career, and relationships.",
  keywords: ["Saju", "Four Pillars of Destiny", "K-Saju", "Korean Astrology", "Cosmic Blueprint", "Five Elements", "Astrology Chart"],
  authors: [{ name: "Celestial Architect Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body className="min-h-full flex flex-col bg-background text-on-surface antialiased overflow-x-hidden font-body-md">
        {/* Google Analytics (GA4) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-N9TE73EEFQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N9TE73EEFQ', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        {/* Twinkling star field background */}
        <StarField />
        
        {/* Navigation Bar (Header & Mobile Bottom Nav) */}
        <Navbar />
        
        {/* Main Content Layout with padding for navigation bar */}
        <div className="flex-1 flex flex-col min-h-screen pt-16 pb-24 md:pb-16">
          {children}
        </div>
      </body>
    </html>
  );
}
