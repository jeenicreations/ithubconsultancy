"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { COMPANY_INFO, TRAINING_COURSES, TrainingCourse } from "@/data/site-data";
import { NeonDivider } from "@/components/NeonDivider";
import { useEnquiry } from "@/components/EnquiryContext";
import { ContactSection } from "@/components/ContactSection";

const CATEGORIES: Array<"All" | TrainingCourse["category"]> = [
  "All",
  "IT Training",
  "Cloud & Data",
  "Non-IT & Corporate",
];

export default function TrainingPage() {
  const { openEnquiry } = useEnquiry();
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | TrainingCourse["category"]
  >("All");

  const filtered =
    selectedCategory === "All"
      ? TRAINING_COURSES
      : TRAINING_COURSES.filter((c) => c.category === selectedCategory);

  return (
    <div className="bg-[#080808] min-h-screen">
      {/* Page Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-cyber-grid">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[720px] rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,106,0,0.6) 0%, rgba(255,36,72,0.28) 55%, transparent 75%)",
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
                <GraduationCap className="h-3.5 w-3.5 text-[#FF2448]" />
                <span>INDUSTRY-ORIENTED PROGRAMS</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-black tracking-wide text-white leading-tight">
                IT &amp; NON-IT{" "}
                <span className="text-[#FF6A00] text-glow-orange">
                  TRAINING PROGRAMS
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#C6C6C6] max-w-2xl leading-relaxed">
                Practical, mentor-led training designed by industry
                professionals in Bangalore to help freshers and career switchers
                build job-ready skills.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiry({
                      service: "IT Training Programs",
                      heading: "TRAINING BATCH ENQUIRY",
                    })
                  }
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#FF9500] bg-gradient-to-r from-[#FF6A00] to-[#C74700] px-7 py-3.5 font-display text-xs font-extrabold tracking-[0.18em] text-white shadow-[0_0_24px_rgba(255,106,0,0.45)] hover:shadow-[0_0_32px_rgba(255,149,0,0.7)] transition-all cursor-pointer"
                >
                  <span>ENQUIRE FOR NEXT BATCH</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-3.5 font-display text-xs font-bold tracking-[0.16em] text-white hover:border-[#FF7900] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#FF9500]" />
                  <span>CALL {COMPANY_INFO.phone}</span>
                </a>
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
                  src="/images/card-training.jpg"
                  alt="IT Hub Consultancy Bangalore training classroom"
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
                    HANDS-ON CLASSROOM &amp; LIVE SESSIONS
                  </p>
                  <p className="mt-1 text-xs text-[#C6C6C6]">
                    Real-time projects, mock assessments, and placement
                    readiness support.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <NeonDivider variant="red" />

      {/* Courses Catalog */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                AVAILABLE{" "}
                <span className="text-[#FF6A00] text-glow-orange">
                  COURSE TRACKS
                </span>
              </h2>
              <p className="mt-1.5 text-sm text-[#C6C6C6]">
                Filter by category and request syllabus &amp; verified batch
                timings from our Bangalore desk.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 font-tech text-xs font-bold tracking-[0.14em] uppercase transition-all cursor-pointer ${
                      active
                        ? "border border-[#FF9500] bg-gradient-to-r from-[#FF6A00] to-[#C74700] text-white shadow-[0_0_18px_rgba(255,106,0,0.45)]"
                        : "border border-white/15 bg-[#151515] text-[#C6C6C6] hover:border-[#FF7900]/60 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course, idx) => (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-dark glass-dark-hover relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 overflow-hidden"
              >
                <div className="absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-transparent" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF7900]/55 bg-[#FF6A00]/20 px-3 py-1 font-display text-[10px] font-bold tracking-[0.16em] text-[#FF9500]">
                      <Sparkles className="h-3 w-3 text-[#FF2448]" />
                      {course.category}
                    </span>
                    <BookOpen className="h-4 w-4 text-[#FF7900]" />
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-white">
                    {course.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C6C6C6]">
                    {course.description}
                  </p>

                  <div className="mt-5">
                    <p className="font-tech text-xs font-bold tracking-[0.16em] uppercase text-[#FF9500] mb-2">
                      Skills Covered
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {course.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#C6C6C6]">
                    <Clock className="h-3.5 w-3.5 text-[#FF7900] shrink-0" />
                    <span>{course.durationNote}</span>
                  </div>
                  <p className="text-[11px] font-tech tracking-[0.12em] uppercase text-white/75">
                    Mode: {course.mode}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiry({
                        service: "IT Training Programs",
                        heading: `ENQUIRE: ${course.title.toUpperCase()}`,
                        prefillMessage: `Hello, I would like batch schedule, syllabus, and duration details for ${course.title}.`,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF7900]/75 bg-[#FF6A00]/20 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-white hover:bg-[#FF6A00]/35 transition-all cursor-pointer"
                  >
                    <span>REQUEST BATCH DETAILS</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FF9500]" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Direct Contact Strip */}
          <div className="mt-12 glass-dark rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-extrabold text-white">
                NEED HELP CHOOSING A TRAINING TRACK?
              </h3>
              <p className="text-sm text-[#C6C6C6]">
                Speak directly with our Bangalore academic &amp; career
                counsellors.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#FF9500]"
              >
                <Phone className="h-4 w-4 text-[#FF7900]" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center gap-2 text-white hover:text-[#FF9500]"
              >
                <Mail className="h-4 w-4 text-[#FF7900]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <span className="inline-flex items-center gap-2 text-[#C6C6C6]">
                <MapPin className="h-4 w-4 text-[#FF2448]" />
                <span>{COMPANY_INFO.location}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
