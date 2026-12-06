import type { Metadata, Viewport } from "next";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: "InfoVibex Edge | Decode the market. Master the Edge.",
  description:
    "Institutional market intelligence, disciplined trading insights, and proprietary Nifty Trend Lock analysis for strategic market participation.",
  keywords: [
    "InfoVibex Edge",
    "Nifty Trend Lock",
    "Trading Intelligence",
    "Nifty 50 Levels",
    "Bank Nifty Analysis",
    "Financial Markets",
    "Institutional Order Flow",
  ],
  authors: [{ name: "InfoVibex Edge" }],
  creator: "InfoVibex Edge",
  metadataBase: new URL("https://infovibextrader.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://infovibextrader.com",
    title: "InfoVibex Edge — Precision Meets Market Intelligence",
    description: "Decode the market. Master the Edge. Market charts, published daily levels, and historical mapping outcomes.",
    siteName: "InfoVibex Edge",
    images: [
      {
        url: "/images/infovibex-brand.png",
        width: 768,
        height: 768,
        alt: "InfoVibex Edge market intelligence artwork",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InfoVibex Edge | Decode the market. Master the Edge.",
    description: "Market charts, published daily levels, and historical mapping outcomes.",
    images: ["/images/infovibex-brand.png"],
  },
  icons: {
    icon: "/images/infovibex-brand.png",
    apple: "/images/infovibex-brand.png",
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
