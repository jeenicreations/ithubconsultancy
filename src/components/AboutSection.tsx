"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { ABOUT_HIGHLIGHTS, COMPANY_INFO } from "@/data/site-data";
import { NeonDivider } from "@/components/NeonDivider";

export function AboutSection() {
  return (
    <section id="about" className="relative py-16 sm:py-24 bg-[#080808]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <NeonDivider variant="orange" className="mb-14" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Visual Corporate Glass Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#FF6A00]/50 bg-[#151515] shadow-[0_24px_70px_rgba(0,0,0,0.78),0_0_36px_rgba(255,106,0,0.18)]">
              <div className="relative h-[340px] sm:h-[420px] w-full">
                <Image
                  src="/images/about-corporate.jpg"
                  alt="IT Hub Consultancy Bangalore corporate training and placement center"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,8,8,0.25) 0%, rgba(8,8,8,0.86) 100%)",
                  }}
                />
              </div>

              {/* Red & Orange accent edge */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-transparent" />

              {/* Floating Bottom Glass Tag */}
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/15 bg-[#0C0C0C]/80 p-4 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-xs font-bold tracking-[0.18em] text-[#FF9500] uppercase">
                      BANGALORE HEADQUARTERS
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                      <MapPin className="h-4 w-4 text-[#FF2448] shrink-0" />
                      <span>{COMPANY_INFO.location}</span>
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF6A00]/50 bg-[#FF6A00]/20">
                    <ShieldCheck className="h-5 w-5 text-[#FF9500]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Info & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/45 bg-[#FF6A00]/10 px-3.5 py-1.5 font-display text-[11px] font-bold tracking-[0.2em] text-[#FF9500] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF2448]" />
              <span>WHO WE ARE</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-wide text-white leading-tight">
              ABOUT{" "}
              <span className="text-[#FF6A00] text-glow-orange">
                IT HUB CONSULTANCY BANGALORE
              </span>
            </h2>

            <div className="h-[2px] w-28 bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-transparent shadow-[0_0_12px_#FF2448]" />

            <p className="text-base sm:text-lg leading-relaxed text-white/90">
              We are a dedicated Training and Placement organization committed
              to empowering job seekers with the right skills and career
              opportunities.
            </p>

            {/* Glass Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item}
                  className="glass-dark glass-dark-hover rounded-2xl p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FF7900]/50 bg-[#FF6A00]/20 text-[#FF9500]">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-display text-[10px] font-bold tracking-[0.2em] text-[#FF7900] mb-1">
                      PILLAR 0{idx + 1}
                    </span>
                    <p className="text-sm font-medium leading-snug text-white">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/placements"
                className="inline-flex items-center gap-2 rounded-full border border-[#FF7900] bg-[#FF6A00]/20 px-6 py-3 font-display text-xs font-bold tracking-[0.16em] text-white hover:bg-[#FF6A00]/35 transition-all shadow-[0_0_20px_rgba(255,106,0,0.3)]"
              >
                <span>EXPLORE PLACEMENT SUPPORT</span>
                <ArrowRight className="h-4 w-4 text-[#FF9500]" />
              </Link>
              <Link
                href="/training"
                className="inline-flex items-center gap-2 font-tech text-sm font-bold tracking-[0.14em] uppercase text-[#C6C6C6] hover:text-[#FF9500] transition-colors"
              >
                <span>VIEW TRAINING TRACKS</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
