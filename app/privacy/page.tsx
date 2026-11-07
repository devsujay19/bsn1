import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShieldCheck, Lock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export const metadata = {
  title: "Privacy Policy | InfoVibex Trader",
  description: "Official privacy policy and data governance disclosure for InfoVibex Trader.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-neutral-300 font-sans selection:bg-gold-500/30 selection:text-gold-200">
      {/* Top Header */}
      <header className="border-b border-white/10 bg-[#090909]/80 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden p-0.5 bg-gold-500 shadow-gold-subtle">
              <Image
                src={SITE_CONFIG.logoUrl}
                alt="InfoVibex Logo"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
            </div>
            <span className="font-display font-bold text-white text-base">
              {SITE_CONFIG.name}
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-mono text-gold-400 hover:text-gold-300 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Main Website</span>
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-8 text-sm leading-relaxed">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-gold-500/10 text-gold-400 font-mono text-xs mb-3 border border-gold-500/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>DATA GOVERNANCE & PRIVACY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-neutral-500 mt-2">
            Last Updated: November 2026 • Governing Law: Republic of India
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">1. Introduction</h2>
          <p>
            InfoVibex Trader (&quot;we,&quot; &quot;our,&quot; or &quot;the Brand&quot;) respects the confidentiality of all visitors, subscribers, and community members. This Privacy Policy details how we collect, store, and process personal data when you interact with our website, join our trading community, or submit enquiries to our strategy desk.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">2. Information We Collect</h2>
          <p>
            We collect personal information solely when voluntarily provided by you through our contact forms or community access channels. This includes:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-neutral-400">
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Telephone or WhatsApp contact number (optional)</li>
            <li>Enquiry subjects and specific message content</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">3. Security and Storage (Supabase Backend)</h2>
          <p>
            Contact submissions are stored in an encrypted PostgreSQL database hosted via Supabase with active Row-Level Security (RLS). Public users are permitted solely to insert valid contact submissions; no unauthorized or public entity can query, read, update, or delete your information.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">4. No Sale of Personal Data</h2>
          <p>
            InfoVibex Trader does not sell, rent, monetize, or disclose your contact details to third-party telemarketers, brokers, or external advertising syndicates. Your data is strictly utilized to respond to your direct queries.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">5. Contact Our Privacy Officer</h2>
          <p>
            For inquiries regarding your stored records or requests for data deletion, please contact our desk at:
          </p>
          <div className="p-4 rounded-xl bg-[#121212] border border-white/10 font-mono text-xs text-gold-300">
            {SITE_CONFIG.contact.supportEmail}
          </div>
        </section>
      </main>
    </div>
  );
}
