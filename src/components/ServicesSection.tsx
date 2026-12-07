"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Code2,
  Compass,
  GraduationCap,
  Mic,
} from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/site-data";
import { NeonDivider } from "@/components/NeonDivider";

const ICON_MAP: Record<ServiceItem["iconName"], React.ElementType> = {
  GraduationCap,
  Briefcase,
  Code2,
  Building2,
  Compass,
  Mic,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-16 sm:py-24 bg-[#0B0B0B] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <NeonDivider variant="red" className="mb-14" />

        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/45 bg-[#FF6A00]/10 px-4 py-1.5 font-display text-[11px] font-bold tracking-[0.22em] text-[#FF9500] uppercase mb-3">
            CORE CAPABILITIES
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-wide text-white">
            OUR <span className="text-[#FF6A00] text-glow-orange">SERVICES</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#C6C6C6]">
            Comprehensive training, career counselling, and placement support
            built for IT and Non-IT job seekers in Bangalore.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  href={service.href}
                  className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#FF6A00]/40 bg-[#151515]/85 p-6 sm:p-7 backdrop-blur-xl shadow-[0_18px_45px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF9500] hover:shadow-[0_22px_55px_rgba(0,0,0,0.8),0_0_30px_rgba(255,106,0,0.28)]"
                >
                  {/* Top red-to-orange glowing line */}
                  <div className="absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-transparent opacity-75 group-hover:opacity-100 transition-opacity" />

                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF7900]/55 bg-gradient-to-br from-[#FF6A00]/25 to-[#FF2448]/15 text-[#FF9500] shadow-[0_0_18px_rgba(255,106,0,0.25)]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#FF2448]">
                        SERVICE {service.number}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold tracking-wide text-white group-hover:text-[#FF9500] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C6C6C6]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-display font-bold tracking-[0.16em] text-[#FF7900]">
                    <span>EXPLORE SERVICE</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
