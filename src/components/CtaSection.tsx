"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryContext";

export function CtaSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] border border-[#FF9500]/70 p-8 sm:p-14 text-center shadow-[0_26px_80px_rgba(255,106,0,0.28)]"
          style={{
            background:
              "linear-gradient(135deg, #FF6A00 0%, #C74700 48%, #8F1D2C 100%)",
          }}
        >
          {/* Dark glass overlay */}
          <div className="absolute inset-0 bg-[#080808]/45 backdrop-blur-md" />

          {/* Red glowing divider lines */}
          <div className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF2448] to-transparent shadow-[0_0_16px_#FF2448]" />
          <div className="absolute inset-x-10 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF2448] to-transparent shadow-[0_0_16px_#FF2448]" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-4 py-1.5 font-display text-[11px] font-bold tracking-[0.22em] text-[#FFB15C] mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>TAKE THE NEXT STEP</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black tracking-wide text-white text-glow-white">
              READY TO START YOUR CAREER JOURNEY?
            </h2>

            <p className="mt-4 text-base sm:text-lg text-white/90">
              Join IT Hub Consultancy Bangalore today and take the first step
              towards a brighter future.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() =>
                  openEnquiry({
                    heading: "CONTACT US TODAY",
                    service: "IT Training Programs",
                  })
                }
                className="inline-flex items-center gap-3 rounded-full border border-white/60 bg-[#080808]/85 px-8 py-4 font-display text-xs sm:text-sm font-extrabold tracking-[0.2em] text-white shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(255,149,0,0.4)] hover:border-[#FFB15C] hover:bg-black cursor-pointer"
              >
                <span>CONTACT US TODAY</span>
                <ArrowRight className="h-4 w-4 text-[#FF9500]" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
