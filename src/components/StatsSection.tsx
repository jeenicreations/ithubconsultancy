"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Info } from "lucide-react";
import { COMPANY_STATS } from "@/data/site-data";
import { NeonDivider } from "@/components/NeonDivider";

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      <span className="text-[#FF6A00] text-glow-orange">{suffix}</span>
    </span>
  );
}

export function StatsSection() {
  return (
    <section
      id="statistics"
      className="relative py-16 sm:py-22 bg-[#080808] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <NeonDivider variant="orange" className="mb-14" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-dark relative rounded-2xl p-6 sm:p-7 text-center overflow-hidden"
            >
              <div className="absolute inset-x-6 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF2448] to-[#FF7900]" />
              <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 font-tech text-base sm:text-lg font-bold tracking-[0.08em] uppercase text-white">
                {stat.label}
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-[#C6C6C6]">
                {stat.note}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-[#C6C6C6]">
          <Info className="h-3.5 w-3.5 text-[#FF7900] shrink-0" />
          <span>
            Milestones marked pending audit verification are published subject to
            official verification. 100% Placement Assistance denotes dedicated
            career, resume, and interview support.
          </span>
        </div>

        <NeonDivider variant="red" className="mt-14" />
      </div>
    </section>
  );
}
