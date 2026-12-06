"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Info,
  Mail,
  MessageCircle,
  Send,
  Youtube,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function getExternalUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function ChannelButton({
  href,
  label,
  Icon,
  className,
}: {
  href: string;
  label: string;
  Icon: LucideIcon;
  className: string;
}) {
  const safeHref = getExternalUrl(href);
  const buttonClass = `flex w-full max-w-[280px] items-center justify-center gap-3 rounded-2xl px-6 py-5 text-sm font-extrabold uppercase tracking-wider transition-all duration-200 ${
    safeHref
      ? className
      : "cursor-not-allowed border border-white/10 bg-neutral-800 text-neutral-500"
  }`;

  if (!safeHref) {
    return (
      <button type="button" className={buttonClass} disabled>
        <Icon className="h-5 w-5" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass}
    >
      <Icon className="h-5 w-5" />
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 opacity-70" />
    </a>
  );
}

export default function CommunityLinks() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const whatsappUrl = SITE_CONFIG.community.whatsapp.url;
  const telegramUrl = SITE_CONFIG.community.telegram.url;
  const missingLinks = !getExternalUrl(whatsappUrl) || !getExternalUrl(telegramUrl);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result: unknown = await response.json();
      const errorMessage =
        result &&
        typeof result === "object" &&
        "error" in result &&
        typeof result.error === "string"
          ? result.error
          : "Unable to send your enquiry. Please try again.";

      if (!response.ok) {
        throw new Error(errorMessage);
      }

      setForm(EMPTY_FORM);
      setFormStatus({
        type: "success",
        message: "Your enquiry has been sent. Thank you for getting in touch.",
      });
    } catch (error) {
      setFormStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your enquiry. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      aria-label="Contact InfoVibex and join its channels"
      className="relative border-t border-white/5 bg-background py-12 sm:py-16 lg:py-20 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-950/40 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-gold-400 sm:text-xs">
          <Mail className="h-3.5 w-3.5" />
          <span>CONTACT & COMMUNITY</span>
        </div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
          GET IN TOUCH
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-xs font-light leading-relaxed text-neutral-400 sm:text-base">
          Send the desk a message, or connect with us through our official channels.
        </p>

        <div className="mx-auto mt-8 grid max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#101010] text-left shadow-[0_24px_80px_rgba(0,0,0,0.35)] lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative flex flex-col justify-between overflow-hidden border-b border-white/10 bg-gradient-to-br from-gold-950/50 via-[#101010] to-[#101010] p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold-500/10 blur-3xl" />
            <div className="relative">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/30 bg-gold-500/10 text-gold-300">
                <Mail className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Send an enquiry
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Have a question about our market updates or membership? Leave a message and the team can follow up with you.
              </p>
            </div>
            <p className="relative mt-8 text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Your details are shared with the InfoVibex team.
            </p>
          </div>

          <form onSubmit={submitEnquiry} className="space-y-4 p-5 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-medium text-neutral-300">
                <span>Name <span className="text-gold-400">*</span></span>
                <input
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-3 text-sm text-white outline-none transition focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium text-neutral-300">
                <span>Email <span className="text-gold-400">*</span></span>
                <input
                  required
                  type="email"
                  maxLength={254}
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-3 text-sm text-white outline-none transition focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15"
                  placeholder="you@example.com"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium text-neutral-300">
                <span>Phone <span className="text-neutral-500">(optional)</span></span>
                <input
                  type="tel"
                  maxLength={30}
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-3 text-sm text-white outline-none transition focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15"
                  placeholder="Phone number"
                />
              </label>
              <label className="space-y-1.5 text-xs font-medium text-neutral-300">
                <span>Subject <span className="text-neutral-500">(optional)</span></span>
                <input
                  maxLength={120}
                  value={form.subject}
                  onChange={(event) => setForm({ ...form, subject: event.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-3.5 py-3 text-sm text-white outline-none transition focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15"
                  placeholder="What is this about?"
                />
              </label>
            </div>
            <label className="block space-y-1.5 text-xs font-medium text-neutral-300">
              <span>Message <span className="text-gold-400">*</span></span>
              <textarea
                required
                minLength={10}
                maxLength={5000}
                rows={5}
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                className="w-full resize-y rounded-xl border border-white/10 bg-black/40 px-3.5 py-3 text-sm text-white outline-none transition focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15"
                placeholder="How can we help?"
              />
            </label>

            {formStatus && (
              <p
                role={formStatus.type === "error" ? "alert" : "status"}
                className={`rounded-xl border px-3.5 py-3 text-sm ${
                  formStatus.type === "success"
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-red-500/30 bg-red-500/10 text-red-300"
                }`}
              >
                {formStatus.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              suppressHydrationWarning
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 px-5 py-3 text-sm font-extrabold text-black shadow-[0_0_24px_rgba(212,175,55,0.2)] transition hover:shadow-[0_0_32px_rgba(212,175,55,0.38)] disabled:cursor-wait disabled:opacity-60 sm:w-auto"
            >
              <span>{isSubmitting ? "Sending..." : "Send enquiry"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        <div className="mt-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            Or connect directly
          </p>
          <div className="mt-4 grid grid-cols-1 justify-items-center gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ChannelButton
              href={whatsappUrl}
              label="Join WhatsApp"
              Icon={MessageCircle}
              className="border border-[#25D366]/70 bg-[#25D366] text-[#04170b] shadow-[0_0_24px_rgba(37,211,102,0.3)] hover:bg-[#38e477] hover:shadow-[0_0_36px_rgba(37,211,102,0.48)]"
            />
            <ChannelButton
              href={telegramUrl}
              label="Join Telegram"
              Icon={Send}
              className="border border-[#229ED9]/70 bg-[#229ED9] text-white shadow-[0_0_24px_rgba(34,158,217,0.3)] hover:bg-[#38afe8] hover:shadow-[0_0_36px_rgba(34,158,217,0.48)]"
            />
            <ChannelButton
              href="https://www.youtube.com/@MdErshadAlam-x5g"
              label="YouTube Channel"
              Icon={Youtube}
              className="border border-[#FF0033]/70 bg-[#FF0033] text-white shadow-[0_0_24px_rgba(255,0,51,0.3)] hover:bg-[#ff1a45] hover:shadow-[0_0_36px_rgba(255,0,51,0.48)]"
            />
          </div>
        </div>

        {missingLinks && (
          <p
            role="status"
            className="mx-auto mt-5 flex max-w-xl items-center justify-center gap-2 text-xs text-amber-300"
          >
            <Info className="h-4 w-4 flex-shrink-0" />
            <span>
              Add the channel URLs to NEXT_PUBLIC_WHATSAPP_URL and NEXT_PUBLIC_TELEGRAM_URL to activate both buttons.
            </span>
          </p>
        )}
      </div>
    </section>
  );
}
