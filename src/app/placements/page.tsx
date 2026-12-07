"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  Mic,
  ShieldAlert,
  Users,
} from "lucide-react";
import { NeonDivider } from "@/components/NeonDivider";
import { useEnquiry } from "@/components/EnquiryContext";
import { ContactSection } from "@/components/ContactSection";

const PLACEMENT_STEPS = [
  {
    step: "01",
    title: "Career Assessment & Roadmap",
    description:
      "One-on-one evaluation of your education, existing skills, and target IT or Non-IT domain to align you with realistic opportunities.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Resume & Profile Optimization",
    description:
      "ATS-friendly resume structuring, project articulation, and LinkedIn profile positioning tailored for Bangalore recruiters.",
    icon: FileCheck2,
  },
  {
    step: "03",
    title: "Technical & HR Mock Interviews",
    description:
      "Structured practice interviews with actionable feedback to build confidence across aptitude, technical rounds, and HR discussions.",
    icon: Mic,
  },
  {
    step: "04",
    title: "Employer Connect & Interview Drives",
    description:
      "Dedicated placement assistance coordinating candidate referrals and interview scheduling with verified hiring teams.",
    icon: Users,
  },
];

const HIRING_SECTORS = [
  {
    sector: "Software & Technology Services",
    roles: "Full Stack, Java/Python, QA Testing, L1/L2 IT Support",
  },
  {
    sector: "Startups & Product Teams",
    roles: "Frontend Engineering, Support Ops, Data & MIS Reporting",
  },
  {
    sector: "Corporate Operations & Admin",
    roles: "Office Administration, Back-Office Operations, Coordination",
  },
  {
    sector: "Customer Relations & Inside Sales",
    roles: "Client Support, CRM Executives, Business Development",
  },
];

export default function PlacementsPage() {
  const { openEnquiry } = useEnquiry();

  return (
    <div className="bg-[#080808] min-h-screen">
      {/* Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-cyber-grid">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[720px] rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,106,0,0.6) 0%, rgba(255,36,72,0.3) 55%, transparent 75%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/50 bg-[#FF6A00]/10 px-4 py-1.5 font-display text-[11px] font-bold tracking-[0.22em] text-[#FF9500] uppercase">
                <Briefcase className="h-3.5 w-3.5 text-[#FF2448]" />
                <span>DEDICATED PLACEMENT ASSISTANCE</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-black tracking-wide text-white leading-tight">
                PLACEMENT SUPPORT &amp;{" "}
                <span className="text-[#FF6A00] text-glow-orange">
                  CAREER LAUNCHPAD
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#C6C6C6] max-w-2xl leading-relaxed">
                IT Hub Consultancy Bangalore provides structured placement
                assistance, interview preparation, and career guidance for
                freshers and experienced professionals across IT and Non-IT
                sectors.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      service: "Placement Assistance",
                      heading: "PLACEMENT ASSISTANCE ENQUIRY",
                    })
                  }
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#FF9500] bg-gradient-to-r from-[#FF6A00] to-[#C74700] px-7 py-3.5 font-display text-xs font-extrabold tracking-[0.18em] text-white shadow-[0_0_24px_rgba(255,106,0,0.45)] cursor-pointer"
                >
                  <span>REGISTER FOR PLACEMENT SUPPORT</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/jobs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3.5 font-display text-xs font-bold tracking-[0.16em] text-white hover:border-[#FF7900] transition-colors"
                >
                  <span>EXPLORE JOB TRACKS</span>
                  <ArrowRight className="h-4 w-4 text-[#FF9500]" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5"
            >
              <div className="relative h-72 sm:h-84 rounded-3xl overflow-hidden border border-[#FF7900]/55 bg-[#151515] shadow-[0_24px_60px_rgba(0,0,0,0.8),0_0_30px_rgba(255,106,0,0.2)]">
                <Image
                  src="/images/card-placements.jpg"
                  alt="Corporate placement and recruitment environment"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.88) 100%)",
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-[#0C0C0C]/85 p-4 backdrop-blur-xl">
                  <p className="font-display text-xs font-bold tracking-[0.18em] text-[#FF9500]">
                    FRESHERS &amp; EXPERIENCED SUPPORT
                  </p>
                  <p className="mt-1 text-xs text-[#C6C6C6]">
                    Dedicated preparation from resume building to final HR
                    interviews.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <NeonDivider variant="red" />

      {/* 4-Stage Placement Pipeline */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
              HOW OUR{" "}
              <span className="text-[#FF6A00] text-glow-orange">
                PLACEMENT PROCESS
              </span>{" "}
              WORKS
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#C6C6C6]">
              Step-by-step guidance designed to bridge your skills with employer
              expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLACEMENT_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="glass-dark glass-dark-hover relative rounded-3xl p-6 overflow-hidden"
                >
                  <div className="absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-transparent" />
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF7900]/60 bg-[#FF6A00]/20 text-[#FF9500]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#FF2448]">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C6C6C6]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <NeonDivider variant="orange" />

      {/* Career Guidance & Interview Support */}
      <section
        id="career-guidance"
        className="py-16 sm:py-22 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="glass-dark rounded-3xl p-6 sm:p-8 space-y-4">
              <span className="inline-block font-display text-[11px] font-bold tracking-[0.2em] text-[#FF9500]">
                CAREER GUIDANCE
              </span>
              <h3 className="font-display text-2xl font-extrabold text-white">
                PERSONALIZED MENTORING &amp; STRATEGY
              </h3>
              <p className="text-sm sm:text-base text-[#C6C6C6] leading-relaxed">
                Choosing between software development, testing, support, or
                Non-IT corporate tracks can feel overwhelming. Our counsellors
                help you select a clear career path aligned with your strengths.
              </p>
              <ul className="space-y-2.5 pt-2">
                {[
                  "Domain selection guidance for IT vs Non-IT opportunities",
                  "Skill-gap analysis and practical upskilling roadmap",
                  "Career transition planning for gaps or non-technical backgrounds",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-white">
                    <CheckCircle2 className="h-4 w-4 text-[#FF7900] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              id="interview-support"
              className="glass-dark rounded-3xl p-6 sm:p-8 space-y-4 scroll-mt-24"
            >
              <span className="inline-block font-display text-[11px] font-bold tracking-[0.2em] text-[#FF2448]">
                INTERVIEW PREPARATION
              </span>
              <h3 className="font-display text-2xl font-extrabold text-white">
                CANDIDATE &amp; INTERVIEW SUPPORT
              </h3>
              <p className="text-sm sm:text-base text-[#C6C6C6] leading-relaxed">
                Build real interview confidence with mock rounds, communication
                coaching, and technical question walkthroughs before you face
                hiring managers.
              </p>
              <ul className="space-y-2.5 pt-2">
                {[
                  "One-on-one mock HR and technical interview sessions",
                  "Project explanation & problem-solving articulation drills",
                  "Aptitude, communication, and corporate etiquette readiness",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-white">
                    <CheckCircle2 className="h-4 w-4 text-[#FF7900] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Target Hiring Sectors (Transparent instead of invented logos) */}
          <div className="glass-dark rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="font-display text-[11px] font-bold tracking-[0.2em] text-[#FF9500] uppercase">
                  HIRING ECOSYSTEM
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
                  TARGET HIRING SECTORS IN BANGALORE
                </h3>
              </div>
              <Building2 className="h-7 w-7 text-[#FF7900] shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {HIRING_SECTORS.map((item) => (
                <div
                  key={item.sector}
                  className="rounded-2xl border border-white/10 bg-[#151515]/85 p-4"
                >
                  <h4 className="font-display text-sm font-bold text-[#FF9500]">
                    {item.sector}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C6C6C6]">
                    {item.roles}
                  </p>
                </div>
              ))}
            </div>

            {/* Transparent Placement Assistance Note */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#FF6A00]/35 bg-[#FF6A00]/10 p-4 text-xs leading-relaxed text-[#C6C6C6]">
              <ShieldAlert className="h-4 w-4 text-[#FF9500] shrink-0 mt-0.5" />
              <p>
                <strong className="text-white">Transparency Notice:</strong> IT
                Hub Consultancy Bangalore provides dedicated placement
                assistance, interview scheduling, and career preparation.
                Final hiring decisions depend on candidate performance and
                employer criteria; specific hiring partner details are verified
                and shared directly with registered candidates.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
