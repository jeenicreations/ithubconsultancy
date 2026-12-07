"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { COMPANY_INFO, ENQUIRY_SERVICES, WHATSAPP_URL } from "@/data/site-data";
import { NeonDivider } from "@/components/NeonDivider";

export function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>("IT Training Programs");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 8) {
      setError("Please enter a brief message (minimum 8 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service,
          message: message.trim(),
          source: "Contact Section",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Could not send enquiry. Please call us directly.");
        return;
      }
      setConfirmedRef(data.referenceId || "ITH-CONTACT");
      setFullName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error. Please call 8639225419 or message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 bg-[#080808] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <NeonDivider variant="red" className="mb-14" />

        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/45 bg-[#FF6A00]/10 px-4 py-1.5 font-display text-[11px] font-bold tracking-[0.22em] text-[#FF9500] uppercase mb-3">
            CONNECT WITH US
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-wide text-white">
            CONTACT{" "}
            <span className="text-[#FF6A00] text-glow-orange">
              IT HUB CONSULTANCY
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C6C6C6]">
            Reach our Bangalore counselling &amp; placement desk via phone,
            email, WhatsApp, or the enquiry form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="glass-dark rounded-3xl p-6 sm:p-7 space-y-5">
              <h3 className="font-display text-base font-bold tracking-[0.14em] text-[#FF9500]">
                {COMPANY_INFO.fullName}
              </h3>

              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#151515]/80 p-4 hover:border-[#FF7900]/70 transition-all group"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF6A00]/50 bg-[#FF6A00]/20 text-[#FF9500]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-tech tracking-[0.16em] uppercase text-[#C6C6C6]">
                    Click to Call
                  </span>
                  <span className="font-display text-base font-bold text-white group-hover:text-[#FF9500]">
                    {COMPANY_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#151515]/80 p-4 hover:border-[#FF7900]/70 transition-all group"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF6A00]/50 bg-[#FF6A00]/20 text-[#FF9500]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-tech tracking-[0.16em] uppercase text-[#C6C6C6]">
                    Email Us
                  </span>
                  <span className="block truncate font-body text-sm sm:text-base font-semibold text-white group-hover:text-[#FF9500]">
                    {COMPANY_INFO.email}
                  </span>
                </div>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#FF7900]/60 bg-gradient-to-r from-[#FF6A00]/25 to-[#C74700]/25 p-4 hover:border-[#FF9500] transition-all group"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF9500] bg-[#FF6A00]/40 text-white">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-tech tracking-[0.16em] uppercase text-[#FFB15C]">
                    WhatsApp Instant Chat
                  </span>
                  <span className="font-display text-sm font-bold text-white">
                    Chat with {COMPANY_INFO.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#151515]/80 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF2448]/50 bg-[#FF2448]/15 text-[#FF2448]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-tech tracking-[0.16em] uppercase text-[#C6C6C6]">
                    Location
                  </span>
                  <span className="text-sm font-medium text-white">
                    {COMPANY_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl border border-[#FF6A00]/40 bg-[#151515] shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
              <iframe
                title="IT Hub Consultancy Bangalore Location Map"
                src={COMPANY_INFO.mapsEmbedUrl}
                className="h-56 w-full border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="glass-dark relative h-full rounded-3xl p-6 sm:p-9 overflow-hidden">
              <div className="absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-transparent" />

              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                SEND AN ENQUIRY
              </h3>
              <p className="mt-1.5 text-sm text-[#C6C6C6]">
                Ask about IT training batches, Non-IT/IT job openings, or
                interview preparation sessions.
              </p>

              {confirmedRef ? (
                <div className="mt-8 rounded-2xl border border-[#FF7900]/55 bg-[#FF6A00]/10 p-8 text-center space-y-4">
                  <CheckCircle2 className="h-14 w-14 text-[#FF9500] mx-auto" />
                  <h4 className="font-display text-xl font-bold text-white">
                    Enquiry Confirmed!
                  </h4>
                  <p className="text-sm text-[#C6C6C6] max-w-md mx-auto">
                    Your enquiry has been logged with reference{" "}
                    <span className="font-display font-bold text-[#FF9500]">
                      {confirmedRef}
                    </span>
                    . Our Bangalore team will connect with you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmedRef(null)}
                    className="inline-flex items-center justify-center rounded-full border border-[#FF7900] bg-[#FF6A00]/25 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-white cursor-pointer"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-tech text-xs font-bold tracking-[0.15em] uppercase text-[#C6C6C6] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/15 bg-[#151515]/90 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF7900] focus:outline-none focus:ring-1 focus:ring-[#FF7900]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-tech text-xs font-bold tracking-[0.15em] uppercase text-[#C6C6C6] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-white/15 bg-[#151515]/90 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF7900] focus:outline-none focus:ring-1 focus:ring-[#FF7900]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-tech text-xs font-bold tracking-[0.15em] uppercase text-[#C6C6C6] mb-2"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/15 bg-[#151515]/90 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF7900] focus:outline-none focus:ring-1 focus:ring-[#FF7900]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block font-tech text-xs font-bold tracking-[0.15em] uppercase text-[#C6C6C6] mb-2"
                      >
                        Interested Service *
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#151515] px-4 py-3 text-sm text-white focus:border-[#FF7900] focus:outline-none focus:ring-1 focus:ring-[#FF7900]"
                      >
                        {ENQUIRY_SERVICES.map((srv) => (
                          <option key={srv} value={srv} className="bg-[#151515]">
                            {srv}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-tech text-xs font-bold tracking-[0.15em] uppercase text-[#C6C6C6] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your background, skills, or career goals..."
                      className="w-full rounded-xl border border-white/15 bg-[#151515]/90 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF7900] focus:outline-none focus:ring-1 focus:ring-[#FF7900] resize-none"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-[#FF2448]/60 bg-[#FF2448]/15 px-4 py-3 text-xs text-white">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-[#FF9500] bg-gradient-to-r from-[#FF6A00] via-[#FF7900] to-[#C74700] px-8 py-4 font-display text-xs font-extrabold tracking-[0.18em] text-white shadow-[0_0_26px_rgba(255,106,0,0.45)] hover:shadow-[0_0_34px_rgba(255,149,0,0.75)] transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>SEND ENQUIRY</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
