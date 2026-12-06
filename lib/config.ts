const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_URL?.trim() || "";
const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || "";

export const SITE_CONFIG = {
  name: "InfoVibex Edge",
  shortName: "INFOVIBEX",
  badge: "EDGE",
  legalName: "InfoVibex Edge Financial Intelligence",
  tagline: "Decode the market. Master the Edge.",
  subtagline: "Precision Meets Market Intelligence",
  description:
    "International-grade market intelligence, disciplined trading insights, and proprietary Nifty Trend Lock analysis built for strategic market participation.",
  logoUrl: "/images/infovibex-brand.png",
  motto: "DECODE THE MARKET. MASTER THE EDGE.",

  // Set these public channel URLs through the deployment environment.
  community: {
    telegram: {
      name: "Telegram Channel",
      url: telegramUrl,
      isConfigured: Boolean(telegramUrl),
      statusNote: "Set NEXT_PUBLIC_TELEGRAM_URL to enable this channel",
    },
    whatsapp: {
      name: "WhatsApp VIP Desk",
      url: whatsappUrl,
      isConfigured: Boolean(whatsappUrl),
      statusNote: "Set NEXT_PUBLIC_WHATSAPP_URL to enable this channel",
    },
  },

  disclaimers: {
    generalRisk:
      "Trading in equities, index futures, and options involves substantial risk of loss and is not suitable for all investors. Past performance does not guarantee future results. All content provided by InfoVibex Edge is for educational and market intelligence purposes only and should not be construed as financial, investment, or legal advice.",
  },
};
