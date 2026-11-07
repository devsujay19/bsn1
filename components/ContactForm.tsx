"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  User,
  Phone,
  MessageSquare,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  Info,
} from "lucide-react";
import {
  contactFormSchema,
  ContactFormData,
  SUBJECT_OPTIONS,
} from "@/lib/validations";
import {
  submitContactSubmission,
  isSupabaseConfigured,
  ContactSubmissionResult,
} from "@/lib/supabase";
import { SITE_CONFIG } from "@/lib/config";

export default function ContactForm() {
  const [submissionState, setSubmissionState] = useState<{
    loading: boolean;
    result: ContactSubmissionResult | null;
  }>({
    loading: false,
    result: null,
  });

  const isConfigured = isSupabaseConfigured();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "VIP Membership",
      message: "",
      honeypot: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionState({ loading: true, result: null });
    try {
      const result = await submitContactSubmission(data);
      setSubmissionState({ loading: false, result });
      if (result.success) {
        reset();
      }
    } catch (err: unknown) {
      setSubmissionState({
        loading: false,
        result: {
          success: false,
          message:
            "A technical error occurred while submitting your message. Please check your connection.",
          error: err instanceof Error ? err.message : "UNKNOWN_ERROR",
        },
      });
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Desk & VIP Enquiries"
      className="py-10 sm:py-16 lg:py-20 bg-background relative border-t border-white/5 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-gold-950/40 border border-gold-500/30 text-gold-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase mb-2 sm:mb-3">
            <Mail className="w-3.5 h-3.5 flex-shrink-0" />
            <span>DIRECT INSTITUTIONAL DESK</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            CONNECT WITH INFOVIBEX TRADER
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-neutral-400 leading-relaxed font-light">
            Submit your enquiry for VIP membership vetting, trading community admission, or institutional
            collaboration. Our desk reviews submissions within 24 business hours.
          </p>
        </div>

        {/* Supabase Operational Status Banner */}
        <div className="max-w-4xl mx-auto mb-6 sm:mb-8">
          {isConfigured ? (
            <div className="p-3 sm:p-3.5 rounded-xl bg-bull/10 border border-bull/30 flex items-center justify-between text-xs text-bull">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-bull flex-shrink-0" />
                <span className="font-mono font-medium text-[11px] sm:text-xs">
                  <strong>SUPABASE LIVE BACKEND:</strong> Connected to PostgreSQL database table{" "}
                  <code className="bg-bull/20 px-1 py-0.5 rounded font-bold">contact_submissions</code> with active RLS.
                </span>
              </div>
              <span className="hidden sm:inline font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-bull/20 uppercase tracking-widest">
                Operational
              </span>
            </div>
          ) : (
            <div className="p-3.5 sm:p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <Info className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="text-[11px] sm:text-xs">
                  <strong className="text-amber-300 font-mono uppercase tracking-wider block mb-1">
                    SUPABASE SETUP REQUIRED FOR LIVE FORM PERSISTENCE
                  </strong>
                  To activate real database storage, provide your credentials in{" "}
                  <code className="text-gold-300 font-mono bg-black/60 px-1 py-0.5 rounded">.env.local</code>:
                  <div className="mt-2 font-mono text-[10px] sm:text-[11px] text-neutral-300 bg-black/70 p-2 sm:p-2.5 rounded-lg border border-white/10 overflow-x-auto">
                    NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co<br />
                    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
                  </div>
                  <p className="mt-2 text-neutral-400 font-light">
                    Run the provided migration script in <code className="text-gold-300 font-mono">supabase/migrations/001_create_contact_submissions.sql</code> in your Supabase SQL Editor.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 max-w-5xl mx-auto">
          {/* Left Column: Direct Desk Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 sm:space-y-8 bg-[#101010] p-5 sm:p-8 rounded-3xl border border-white/10 shadow-terminal">
            <div>
              <span className="text-xs font-mono text-gold-400 uppercase tracking-wider font-semibold">
                HEADQUARTERS & STRATEGY DESK
              </span>
              <h3 className="text-2xl font-display font-extrabold text-white mt-1 mb-4">
                Structured Market Communication
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed font-light mb-6">
                All incoming enquiries are triaged directly by senior research associates. We maintain
                strict data confidentiality and never share your details with third parties.
              </p>

              <div className="space-y-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-[#161616] border border-white/5">
                  <div className="text-neutral-500 uppercase text-[10px]">Official Support Email</div>
                  <div className="text-white font-bold text-sm mt-1">{SITE_CONFIG.contact.supportEmail}</div>
                </div>

                <div className="p-4 rounded-xl bg-[#161616] border border-white/5">
                  <div className="text-neutral-500 uppercase text-[10px]">Desk Operating Hours</div>
                  <div className="text-white font-bold text-sm mt-1">{SITE_CONFIG.contact.deskHours}</div>
                </div>

                <div className="p-4 rounded-xl bg-[#161616] border border-white/5">
                  <div className="text-neutral-500 uppercase text-[10px]">Locations</div>
                  <div className="text-white font-bold text-sm mt-1">{SITE_CONFIG.contact.location}</div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                <ShieldCheck className="w-4 h-4 text-gold-400" />
                <span>Protected with Anti-Spam & Row-Level Security</span>
              </div>
            </div>
          </div>

          {/* Right Column: Fully Functional Contact Form */}
          <div className="lg:col-span-7 bg-[#101010] p-5 sm:p-8 lg:p-10 rounded-3xl border border-white/10 shadow-terminal">
            <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center justify-between">
              <span>Send an Official Message</span>
              <span className="text-xs font-mono font-normal text-neutral-500">All fields encrypted</span>
            </h3>

            {/* Submission Status Alert */}
            {submissionState.result && (
              <div
                className={`p-4 rounded-xl mb-6 text-xs ${
                  submissionState.result.success
                    ? "bg-bull/15 border border-bull/40 text-bull"
                    : "bg-bear/15 border border-bear/40 text-bear"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {submissionState.result.success ? (
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-bull" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0 text-bear" />
                  )}
                  <div>
                    <div className="font-bold">
                      {submissionState.result.success ? "Success" : "Submission Notice"}
                    </div>
                    <div className="mt-0.5 leading-relaxed text-neutral-200">
                      {submissionState.result.message}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {/* Anti-spam Honeypot field (hidden from view) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="honeypot">Leave this blank</label>
                <input
                  id="honeypot"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("honeypot")}
                />
              </div>

              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-xs font-mono uppercase tracking-wider text-neutral-300 mb-2 font-medium"
                >
                  Full Name <span className="text-bear">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    disabled={isSubmitting}
                    {...register("fullName")}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#161616] text-white text-sm border focus:outline-none focus:ring-2 transition-all ${
                      errors.fullName
                        ? "border-bear focus:ring-bear/40"
                        : "border-white/10 focus:border-gold-500/60 focus:ring-gold-500/20"
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs text-bear font-mono flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              {/* Email Address & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono uppercase tracking-wider text-neutral-300 mb-2 font-medium"
                  >
                    Email Address <span className="text-bear">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      placeholder="trader@domain.com"
                      disabled={isSubmitting}
                      {...register("email")}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#161616] text-white text-sm border focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? "border-bear focus:ring-bear/40"
                          : "border-white/10 focus:border-gold-500/60 focus:ring-gold-500/20"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-xs text-bear font-mono flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-mono uppercase tracking-wider text-neutral-300 mb-2 font-medium"
                  >
                    Phone / WhatsApp <span className="text-neutral-500">(Optional)</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-500">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      disabled={isSubmitting}
                      {...register("phone")}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#161616] text-white text-sm border focus:outline-none focus:ring-2 transition-all ${
                        errors.phone
                          ? "border-bear focus:ring-bear/40"
                          : "border-white/10 focus:border-gold-500/60 focus:ring-gold-500/20"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-xs text-bear font-mono flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject Dropdown */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-mono uppercase tracking-wider text-neutral-300 mb-2 font-medium"
                >
                  Enquiry Subject <span className="text-bear">*</span>
                </label>
                <select
                  id="subject"
                  disabled={isSubmitting}
                  {...register("subject")}
                  className={`w-full px-4 py-3 rounded-xl bg-[#161616] text-white text-sm border focus:outline-none focus:ring-2 transition-all ${
                    errors.subject
                      ? "border-bear focus:ring-bear/40"
                      : "border-white/10 focus:border-gold-500/60 focus:ring-gold-500/20"
                  }`}
                >
                  {SUBJECT_OPTIONS.map((sub) => (
                    <option key={sub} value={sub} className="bg-neutral-900 text-white">
                      {sub}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p className="mt-1 text-xs text-bear font-mono flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.subject.message}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono uppercase tracking-wider text-neutral-300 mb-2 font-medium"
                >
                  Detailed Message / Request <span className="text-bear">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Please describe your trading background, questions regarding VIP access, or areas of strategic interest..."
                  disabled={isSubmitting}
                  {...register("message")}
                  className={`w-full p-4 rounded-xl bg-[#161616] text-white text-sm border focus:outline-none focus:ring-2 transition-all ${
                    errors.message
                      ? "border-bear focus:ring-bear/40"
                      : "border-white/10 focus:border-gold-500/60 focus:ring-gold-500/20"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-bear font-mono flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:opacity-95 text-black font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-gold-glow hover:shadow-gold-subtle disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>TRANSMITTING ENQUIRY TO DESK...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>SUBMIT OFFICIAL ENQUIRY</span>
                  </>
                )}
              </button>

              <p className="text-center text-[11px] font-mono text-neutral-500">
                Submissions are logged into the secure Supabase database with RLS encryption.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
