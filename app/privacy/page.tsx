import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ShieldCheck, Lock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

export const metadata = {
  title: "Privacy Policy | InfoVibex Edge",
  description: "Official privacy policy and data governance disclosure for InfoVibex Edge.",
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
            Data handling for this website and its community links.
          </p>
        </div>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">1. Introduction</h2>
          <p>
            InfoVibex Edge (&quot;we,&quot; &quot;our,&quot; or &quot;the Brand&quot;) respects the confidentiality of visitors and community members. This policy explains what happens when you browse the website or follow links to our external community channels.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">2. Information We Collect</h2>
          <p>
            If you submit the contact form, we collect your name, email address, optional phone number and subject, and the message you provide. Enquiry records are stored in Firebase Firestore and are accessible only to the site operator.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-neutral-400">
            <li>Contact details and message content submitted through the enquiry form</li>
            <li>WhatsApp account and phone details according to WhatsApp&apos;s policies</li>
            <li>Telegram account details according to Telegram&apos;s policies</li>
            <li>Technical request information used to operate and rate-limit the contact form</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">3. Stored Enquiry Records</h2>
          <p>
            Enquiries submitted through the website are retained in Firebase Firestore so the site operator can respond. Records may be deleted from the Firebase Console when they are no longer needed.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">4. No Sale of Personal Data</h2>
          <p>
            We do not sell or rent stored enquiry records. Information shared with WhatsApp or Telegram is subject to those platforms&apos; own data practices.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-display font-bold text-white">5. Data Requests</h2>
          <p>
            For questions about an existing enquiry record or a deletion request, use one of the official community links on the main page.
          </p>
          <Link href="/#contact" className="inline-flex p-4 rounded-xl bg-[#121212] border border-white/10 font-mono text-xs text-gold-300 hover:text-gold-200">
            WhatsApp and Telegram channels
          </Link>
        </section>
      </main>
    </div>
  );
}
