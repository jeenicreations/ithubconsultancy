"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  MessageSquarePlus,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { COMPANY_INFO, ENQUIRY_SERVICES, WHATSAPP_URL } from "@/data/site-data";
import { useEnquiry } from "@/components/EnquiryContext";

interface FormErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  message?: string;
}

function QuickEnquiryFormBody({
  defaultService,
  defaultMessage,
  heading,
}: {
  defaultService: string;
  defaultMessage: string;
  heading: string;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(defaultService);
  const [message, setMessage] = useState(defaultMessage);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (!service.trim()) {
      nextErrors.service = "Please select an interested service.";
    }
    if (message.trim().length < 8) {
      nextErrors.message = "Please enter a brief message (at least 8 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          service,
          message: message.trim(),
          source: heading,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(
          data?.error || "Unable to submit enquiry. Please call us directly."
        );
        return;
      }
      setSubmittedRef(data.referenceId || "ITH-ENQ");
      setFullName("");
      setPhone("");
      setMessage("");
    } catch {
      setServerError(
        "Network error while sending enquiry. Please try again or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-[#FF7900]/50 bg-[#FF6A00]/10 p-6 text-center space-y-4">
        <CheckCircle2 className="h-12 w-12 text-[#FF9500] mx-auto drop-shadow-[0_0_14px_rgba(255,149,0,0.65)]" />
        <h3 className="font-display text-lg font-bold text-white">
          Enquiry Received!
        </h3>
        <p className="text-sm text-[#C6C6C6] leading-relaxed">
          Thank you for contacting{" "}
          <span className="text-white font-semibold">
            IT Hub Consultancy Bangalore
          </span>
          . Your reference ID is{" "}
          <span className="font-display text-[#FF9500] font-bold">
            {submittedRef}
          </span>
          . Our counsellor will reach out shortly.
        </p>
        <div className="flex flex-col gap-2.5 pt-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF9500] bg-gradient-to-r from-[#FF6A00] to-[#C74700] px-4 py-3 font-display text-xs font-bold tracking-[0.15em] text-white shadow-[0_0_20px_rgba(255,106,0,0.45)]"
          >
            CHAT ON WHATSAPP NOW
          </a>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="text-xs font-tech tracking-wider text-[#C6C6C6] hover:text-white underline cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="qe-name"
          className="block font-tech text-xs font-bold tracking-[0.14em] uppercase text-[#C6C6C6] mb-1.5"
        >
          Full Name *
        </label>
        <input
          id="qe-name"
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Enter your full name"
          className="w-full rounded-xl border border-white/15 bg-[#151515]/90 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF7900] focus:outline-none focus:ring-1 focus:ring-[#FF7900]"
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-[#FF2448]">{errors.fullName}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="qe-phone"
          className="block font-tech text-xs font-bold tracking-[0.14em] uppercase text-[#C6C6C6] mb-1.5"
        >
          Phone Number *
        </label>
        <input
          id="qe-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 9876543210"
          className="w-full rounded-xl border border-white/15 bg-[#151515]/90 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF7900] focus:outline-none focus:ring-1 focus:ring-[#FF7900]"
        />
        {errors.phone && (
          <p className="mt-1 text-xs text-[#FF2448]">{errors.phone}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="qe-service"
          className="block font-tech text-xs font-bold tracking-[0.14em] uppercase text-[#C6C6C6] mb-1.5"
        >
          Interested Service *
        </label>
        <select
          id="qe-service"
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
        {errors.service && (
          <p className="mt-1 text-xs text-[#FF2448]">{errors.service}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="qe-message"
          className="block font-tech text-xs font-bold tracking-[0.14em] uppercase text-[#C6C6C6] mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="qe-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your qualification, preferred domain (IT / Non-IT), or training query..."
          className="w-full rounded-xl border border-white/15 bg-[#151515]/90 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#FF7900] focus:outline-none focus:ring-1 focus:ring-[#FF7900] resize-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#FF2448]">{errors.message}</p>
        )}
      </div>

      {serverError && (
        <div className="rounded-xl border border-[#FF2448]/60 bg-[#FF2448]/15 px-3.5 py-2.5 text-xs text-white">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF9500] bg-gradient-to-r from-[#FF6A00] via-[#FF7900] to-[#C74700] px-5 py-3.5 font-display text-xs font-extrabold tracking-[0.18em] text-white shadow-[0_0_24px_rgba(255,106,0,0.45)] transition-all hover:shadow-[0_0_32px_rgba(255,149,0,0.75)] disabled:opacity-60 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>SUBMITTING...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>SUBMIT ENQUIRY</span>
          </>
        )}
      </button>

      <div className="pt-2 flex items-center justify-between text-xs text-[#C6C6C6] border-t border-white/10">
        <span>Direct Helpline:</span>
        <a
          href={COMPANY_INFO.phoneHref}
          className="inline-flex items-center gap-1.5 font-display font-bold text-[#FF9500] hover:text-white"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>{COMPANY_INFO.phone}</span>
        </a>
      </div>
    </form>
  );
}

export function QuickEnquiryWidget() {
  const {
    isOpen,
    defaultService,
    defaultMessage,
    heading,
    openEnquiry,
    closeEnquiry,
  } = useEnquiry();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeEnquiry();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeEnquiry]);

  return (
    <>
      {/* Fixed Vertical Glass Tab on Right Edge */}
      <button
        type="button"
        onClick={() => openEnquiry({ heading: "QUICK ENQUIRY" })}
        aria-label="Open Quick Enquiry Form"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 group cursor-pointer focus:outline-none"
      >
        <div
          className="animate-quick-tab relative flex flex-col items-center gap-2.5 rounded-l-2xl border border-r-0 border-[#FF7900]/80 px-2.5 py-5 sm:px-3 sm:py-6 backdrop-blur-xl transition-transform duration-300 group-hover:-translate-x-1"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 106, 0, 0.38) 0%, rgba(199, 71, 0, 0.45) 48%, rgba(255, 36, 72, 0.42) 100%)",
          }}
        >
          <span className="absolute inset-0 rounded-l-2xl bg-gradient-to-b from-white/20 via-transparent to-transparent opacity-60 pointer-events-none" />
          <MessageSquarePlus className="h-4 w-4 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
          <span
            className="font-display text-[11px] sm:text-xs font-extrabold tracking-[0.26em] text-white text-glow-white select-none"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            QUICK ENQUIRY
          </span>
          <span className="h-2 w-2 rounded-full bg-[#FF2448] shadow-[0_0_10px_#FF2448]" />
        </div>
      </button>

      {/* Slide-Over Glass Enquiry Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-end bg-black/75 backdrop-blur-sm p-3 sm:p-5"
            onClick={closeEnquiry}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-enquiry-title"
          >
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md max-h-[92vh] overflow-y-auto rounded-3xl border border-[#FF7900]/55 bg-gradient-to-b from-[#1A120D]/95 via-[#101010]/95 to-[#080808]/98 p-6 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(255,106,0,0.22)] backdrop-blur-2xl"
            >
              {/* Top glowing accent bar */}
              <div className="absolute inset-x-6 top-0 h-[2px] rounded-full bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-[#FF9500] shadow-[0_0_14px_#FF6A00]" />

              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6A00]/45 bg-[#FF6A00]/15 px-3 py-1 text-[10px] font-display font-bold tracking-[0.2em] text-[#FF9500] mb-2">
                    <Sparkles className="h-3 w-3" />
                    <span>IT HUB CONSULTANCY BANGALORE</span>
                  </div>
                  <h2
                    id="quick-enquiry-title"
                    className="font-display text-lg sm:text-xl font-extrabold tracking-wide text-white"
                  >
                    {heading}
                  </h2>
                  <p className="text-xs text-[#C6C6C6] mt-1">
                    Connect with our Bangalore counselling &amp; placement desk.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeEnquiry}
                  aria-label="Close enquiry panel"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#C6C6C6] hover:border-[#FF6A00] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <QuickEnquiryFormBody
                key={`${heading}-${defaultService}-${defaultMessage}`}
                defaultService={defaultService}
                defaultMessage={defaultMessage}
                heading={heading}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
