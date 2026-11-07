import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: "InfoVibex Trader | We trade, we build worth.",
  description:
    "Institutional market intelligence, disciplined trading insights, and proprietary Nifty Trend Lock analysis for strategic market participation.",
  keywords: [
    "InfoVibex Trader",
    "Nifty Trend Lock",
    "Trading Intelligence",
    "Nifty 50 Levels",
    "Bank Nifty Analysis",
    "Financial Markets",
    "Institutional Order Flow",
  ],
  authors: [{ name: "InfoVibex Trader" }],
  creator: "InfoVibex Trader",
  metadataBase: new URL("https://infovibextrader.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://infovibextrader.com",
    title: "InfoVibex Trader — Precision Meets Market Intelligence",
    description: "We trade, we build worth. Disciplined trading frameworks, daily market levels, and community.",
    siteName: "InfoVibex Trader",
    images: [
      {
        url: "/images/infovibex-logo.jpg",
        width: 800,
        height: 800,
        alt: "InfoVibex Trader Official Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InfoVibex Trader | We trade, we build worth.",
    description: "Precision meets market intelligence. Disciplined trading insights & daily levels.",
    images: ["/images/infovibex-logo.jpg"],
  },
  icons: {
    icon: "/images/infovibex-logo.jpg",
    apple: "/images/infovibex-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="font-sans bg-background text-foreground antialiased selection:bg-gold-500/30 selection:text-gold-200 min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
