"use client";

import React from "react";
import { motion } from "framer-motion";
import { COMPANY_INFO, WHATSAPP_URL } from "@/data/site-data";

/**
 * FULL ORANGE NEON GLASS WHATSAPP LABEL
 * Strictly uses full orange neon palette (#FF6A00, #FF9500, #FFB15C, #C74700, #FFFFFF, rgba(35,15,0,0.78))
 * Zero green, purple, cyan, blue, or pink.
 */
export function WhatsAppNeonLabel() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Connect on WhatsApp ${COMPANY_INFO.whatsappNumber} for instant enquiry`}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="group fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 block max-w-[calc(100vw-1.5rem)] sm:max-w-none focus:outline-none"
    >
      <div
        className="animate-whatsapp-float relative overflow-hidden rounded-2xl sm:rounded-[22px] border-2 border-[#FF9500] px-3.5 py-2.5 sm:px-5 sm:py-3.5 backdrop-blur-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(35, 15, 0, 0.88) 0%, rgba(199, 71, 0, 0.42) 55%, rgba(255, 106, 0, 0.32) 100%)",
        }}
      >
        {/* Multi-layer glass reflection top sheen */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[20px] opacity-50"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 177, 92, 0.34) 0%, rgba(255, 106, 0, 0.04) 100%)",
          }}
        />

        {/* Animated moving light reflection */}
        <div
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-22deg] animate-scan-line opacity-45"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255, 177, 92, 0.55) 50%, transparent 100%)",
          }}
        />

        {/* Inner orange neon ring */}
        <div
          className="pointer-events-none absolute inset-[2px] rounded-[18px] border border-[#FFB15C]/35"
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-3 sm:gap-4">
          {/* Recognizable WhatsApp logo inside an Orange Glass Icon Container */}
          <div
            className="relative flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-[#FFB15C]/80 shadow-[0_0_24px_rgba(255,106,0,0.75),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-transform duration-300 group-hover:rotate-3"
            style={{
              background:
                "linear-gradient(145deg, rgba(255, 149, 0, 0.92) 0%, rgba(255, 106, 0, 0.88) 55%, rgba(199, 71, 0, 0.95) 100%)",
            }}
          >
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 sm:h-8 sm:w-8 fill-white drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]"
              aria-hidden="true"
            >
              <path d="M16.004 3.2C8.947 3.2 3.2 8.947 3.2 16.004c0 2.26.592 4.467 1.716 6.412L3.1 28.8l6.548-1.718a12.74 12.74 0 0 0 6.356 1.692h.005c7.056 0 12.801-5.747 12.801-12.804C28.81 8.947 23.06 3.2 16.004 3.2Zm7.46 18.21c-.314.885-1.83 1.693-2.54 1.797-.65.097-1.472.138-2.375-.148-.548-.174-1.25-.406-2.148-.795-3.776-1.631-6.241-5.43-6.43-5.683-.188-.252-1.535-2.043-1.535-3.898 0-1.855.97-2.766 1.314-3.144.345-.377.752-.472 1.002-.472.251 0 .502.003.722.013.232.011.542-.088.848.647.314.755 1.066 2.61 1.16 2.799.094.188.157.409.031.66-.126.252-.188.409-.377.63-.188.22-.396.492-.565.66-.188.188-.384.393-.165.77.22.377.977 1.613 2.099 2.613 1.443 1.287 2.66 1.686 3.037 1.874.377.189.597.157.817-.094.22-.252.942-1.1 1.194-1.478.251-.377.502-.314.847-.188.345.126 2.198 1.037 2.575 1.226.377.188.628.283.722.44.094.157.094.91-.22 1.795Z" />
            </svg>
          </div>

          {/* Text Block */}
          <div className="flex flex-col leading-none pr-1">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#FFB15C] uppercase">
                LET&apos;S CONNECT
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#FF9500]/60 bg-[#FF6A00]/25 px-2 py-0.5 font-display text-[9px] font-bold tracking-[0.16em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFB15C] animate-pulse" />
                ONLINE
              </span>
            </div>

            {/* WHATSAPP must be the largest text */}
            <div
              className="font-cyber text-xl sm:text-2xl md:text-[26px] font-extrabold tracking-[0.08em] text-[#FF9500] mt-0.5"
              style={{
                textShadow:
                  "0 0 12px rgba(255, 106, 0, 0.9), 0 0 26px rgba(255, 149, 0, 0.55)",
              }}
            >
              WHATSAPP
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <span className="font-display text-sm sm:text-base font-extrabold tracking-[0.1em] text-white">
                {COMPANY_INFO.phone}
              </span>
              <span className="hidden sm:inline text-[#FFB15C]">•</span>
              <span className="font-tech text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] text-white/95 uppercase">
                INSTANT ENQUIRY • CONNECT WITH US
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.a>
  );
}
