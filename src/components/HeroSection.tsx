"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, GraduationCap, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#080808] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Animated futuristic grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-70" />

      {/* Radial orange & red glows */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[540px] w-[880px] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,106,0,0.55) 0%, rgba(255,36,72,0.28) 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -right-24 h-80 w-80 rounded-full bg-[#FF2448]/20 blur-[110px]"
        aria-hidden="true"
      />

      {/* Animated floating geometric rings & thin red/orange lines (Video 1 inspiration) */}
      <motion.div
        className="pointer-events-none absolute right-[8%] top-20 hidden lg:block h-64 w-64 rounded-full border border-[#FF6A00]/25"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        aria-hidden="true"
      >
        <div className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-[#FF7900] shadow-[0_0_12px_#FF7900]" />
        <div className="absolute inset-6 rounded-full border border-dashed border-[#FF2448]/30" />
      </motion.div>

      <div
        className="pointer-events-none absolute inset-x-0 top-12 h-px bg-gradient-to-r from-transparent via-[#FF2448]/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-10 h-px bg-gradient-to-r from-transparent via-[#FF6A00]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tagline pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#FF6A00]/55 bg-[#151515]/80 px-4 py-2 backdrop-blur-md shadow-[0_0_24px_rgba(255,106,0,0.2)] mb-7"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FF2448]" />
            <span className="font-display text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#FF9500]">
              TRAINING &nbsp;|&nbsp; PLACEMENT &nbsp;|&nbsp; NON IT &amp; IT JOBS
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-[0.06em] text-white leading-[1.08] text-glow-white"
          >
            BUILD YOUR{" "}
            <span className="text-[#FF6A00] text-glow-orange">FUTURE</span>
          </motion.h1>

          {/* Secondary Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-4 font-cyber text-xl sm:text-3xl lg:text-4xl tracking-[0.1em] text-white"
          >
            WE PLACE{" "}
            <span className="relative inline-block text-[#FF9500] text-glow-orange">
              YOUR TALENT.
              <span className="absolute left-0 right-0 -bottom-1.5 h-[2px] bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-transparent shadow-[0_0_12px_#FF2448]" />
            </span>
          </motion.h2>

          {/* Thin red/orange laser divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mx-auto my-8 h-[1.5px] w-48 sm:w-72 bg-gradient-to-r from-transparent via-[#FF2448] to-[#FF7900] shadow-[0_0_14px_rgba(255,36,72,0.75)]"
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-[#C6C6C6]"
          >
            IT Hub Consultancy Bangalore provides industry-oriented training and
            placement assistance for both IT and Non-IT domains. We bridge the
            gap between talent and opportunity.
          </motion.p>

          {/* Glassmorphism CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.48 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
          >
            <Link
              href="/training"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#FF9500] bg-gradient-to-r from-[#FF6A00]/35 via-[#C74700]/40 to-[#FF2448]/30 px-8 py-4 font-display text-xs sm:text-sm font-extrabold tracking-[0.18em] text-white backdrop-blur-xl shadow-[0_0_30px_rgba(255,106,0,0.4)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(255,149,0,0.7)]"
            >
              <GraduationCap className="h-4 w-4 text-[#FF9500]" />
              <span>EXPLORE TRAINING</span>
              <ArrowRight className="h-4 w-4 text-[#FF9500] transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/jobs"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full border border-white/25 bg-white/[0.06] px-8 py-4 font-display text-xs sm:text-sm font-extrabold tracking-[0.18em] text-white backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-[1.03] hover:border-[#FF7900] hover:bg-[#FF6A00]/15 hover:shadow-[0_0_28px_rgba(255,106,0,0.35)]"
            >
              <Briefcase className="h-4 w-4 text-[#FF7900]" />
              <span>VIEW JOBS</span>
              <ArrowRight className="h-4 w-4 text-white/75 transition-transform group-hover:translate-x-1 group-hover:text-[#FF9500]" />
            </Link>
          </motion.div>

          {/* Subtle Location & Domain Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.62 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs font-tech tracking-[0.16em] uppercase text-[#C6C6C6]"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FF6A00] shadow-[0_0_8px_#FF6A00]" />
              Bangalore, Karnataka
            </span>
            <span className="text-white/20">•</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FF2448] shadow-[0_0_8px_#FF2448]" />
              Freshers &amp; Experienced
            </span>
            <span className="text-white/20">•</span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FF9500] shadow-[0_0_8px_#FF9500]" />
              IT &amp; Non-IT Domains
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
