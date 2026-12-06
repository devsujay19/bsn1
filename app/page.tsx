import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarketOverview from "@/components/MarketOverview";
import DailyLevels from "@/components/DailyLevels";
import Performance from "@/components/Performance";
import About from "@/components/About";
import VIPMembership from "@/components/VIPMembership";
import Community from "@/components/Community";
import CommunityLinks from "@/components/CommunityLinks";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col selection:bg-gold-500/30 selection:text-gold-200">
      <Navbar />
      <Hero />
      <MarketOverview />
      <DailyLevels />
      <Performance />
      <About />
      <VIPMembership />
      <Community />
      <CommunityLinks />
      <FAQ />
      <Footer />
    </main>
  );
}
