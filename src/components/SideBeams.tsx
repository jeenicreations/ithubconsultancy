"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Animated side rails & laser edge markers inspired by the first reference video:
 * glowing red divider accents, futuristic telemetry nodes, and subtle vertical beams.
 */
export function SideBeams() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 hidden lg:block overflow-hidden"
      aria-hidden="true"
    >
      {/* Left animated neon rail */}
      <div className="absolute left-4 xl:left-7 top-24 bottom-24 w-px bg-gradient-to-b from-transparent via-[#FF2448]/35 to-transparent">
        <motion.div
          className="w-[3px] -ml-[1px] h-20 rounded-full bg-gradient-to-b from-[#FF2448] via-[#FF6A00] to-transparent shadow-[0_0_14px_#FF2448]"
          animate={{ y: ["0%", "360%", "0%"] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute top-1/4 -left-[3px] h-2 w-2 rounded-full bg-[#FF2448] shadow-[0_0_10px_#FF2448] animate-pulse-beam" />
        <div className="absolute top-2/3 -left-[3px] h-2 w-2 rounded-full bg-[#FF6A00] shadow-[0_0_10px_#FF6A00] animate-pulse-beam" />
      </div>

      {/* Right subtle glowing edge track */}
      <div className="absolute right-4 xl:right-7 top-28 bottom-36 w-px bg-gradient-to-b from-transparent via-[#FF6A00]/30 to-transparent">
        <motion.div
          className="w-[3px] -ml-[1px] h-16 rounded-full bg-gradient-to-b from-transparent via-[#FF7900] to-[#FF2448] shadow-[0_0_14px_#FF6A00]"
          animate={{ y: ["380%", "10%", "380%"] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
