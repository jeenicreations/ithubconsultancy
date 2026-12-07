"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/data/site-data";
import { useEnquiry } from "@/components/EnquiryContext";

export function Navbar() {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#080808]/88 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
          : "bg-[#080808]/60 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-18 sm:h-20">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="IT HUB CONSULTANCY BANGALORE Home"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6A00]/60 bg-gradient-to-br from-[#FF6A00]/25 via-[#151515] to-[#FF2448]/20 shadow-[0_0_18px_rgba(255,106,0,0.35)] transition-transform duration-300 group-hover:scale-105">
            <span className="font-display text-sm font-extrabold tracking-wider text-white">
              IT<span className="text-[#FF7900]">H</span>
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#FF2448] shadow-[0_0_8px_#FF2448]" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm sm:text-base font-extrabold tracking-[0.14em] text-white group-hover:text-[#FF9500] transition-colors">
              IT HUB <span className="text-[#FF6A00]">CONSULTANCY</span>
            </span>
            <span className="font-tech text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] text-[#C6C6C6] uppercase mt-1">
              BANGALORE • TRAINING &amp; PLACEMENTS
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative whitespace-nowrap px-3 xl:px-3.5 py-2 font-tech text-xs xl:text-sm font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${
                  active
                    ? "text-[#FF9500] text-glow-orange"
                    : "text-white hover:text-[#FF7900]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF6A00] via-[#FF9500] to-[#FF2448] shadow-[0_0_10px_#FF6A00]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-2.5 xl:gap-3 shrink-0">
          <a
            href={COMPANY_INFO.phoneHref}
            className="flex whitespace-nowrap items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-tech text-xs font-semibold tracking-wider text-[#C6C6C6] hover:border-[#FF6A00]/60 hover:text-white transition-all"
            aria-label={`Call ${COMPANY_INFO.phone}`}
          >
            <Phone className="h-3.5 w-3.5 text-[#FF7900]" />
            <span>{COMPANY_INFO.phone}</span>
          </a>
          <button
            type="button"
            onClick={() =>
              openEnquiry({
                heading: "GET STARTED — CAREER ENQUIRY",
                service: "IT Training Programs",
              })
            }
            className="group relative inline-flex whitespace-nowrap items-center gap-2 overflow-hidden rounded-full border border-[#FF7900] bg-gradient-to-r from-[#FF6A00]/25 via-[#C74700]/30 to-[#FF2448]/25 px-4 xl:px-5 py-2.5 font-display text-xs font-bold tracking-[0.14em] text-white shadow-[0_0_20px_rgba(255,106,0,0.35)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(255,121,0,0.65)] cursor-pointer"
          >
            <span>GET STARTED</span>
            <ArrowUpRight className="h-4 w-4 text-[#FF9500] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden relative flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF6A00]/45 bg-[#151515]/85 text-white shadow-[0_0_16px_rgba(255,106,0,0.22)] transition-colors hover:border-[#FF7900] cursor-pointer"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X className="h-5 w-5 text-[#FF7900]" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Menu className="h-5 w-5 text-white" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Glowing red/orange bottom divider line */}
      <div className="relative h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#FF2448] to-[#FF6A00] opacity-90 shadow-[0_0_14px_rgba(255,36,72,0.8)]">
        <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-transparent via-[#FF9500] to-transparent animate-scan-line" />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden overflow-hidden border-b border-[#FF6A00]/35 bg-[#080808]/95 backdrop-blur-2xl"
          >
            <div className="flex flex-col gap-1.5 px-5 py-5">
              {NAV_LINKS.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 font-tech text-base font-semibold tracking-[0.14em] uppercase transition-all ${
                        active
                          ? "border border-[#FF6A00]/60 bg-[#FF6A00]/15 text-[#FF9500]"
                          : "border border-white/5 bg-white/[0.02] text-white hover:border-[#FF6A00]/40 hover:text-[#FF7900]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#FF6A00]" />
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-3 flex flex-col gap-2.5 pt-3 border-t border-white/10">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] py-3 font-tech text-sm font-semibold tracking-wider text-white"
                >
                  <Phone className="h-4 w-4 text-[#FF7900]" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openEnquiry({
                      heading: "GET STARTED — CAREER ENQUIRY",
                    });
                  }}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#FF7900] bg-gradient-to-r from-[#FF6A00] to-[#C74700] py-3 font-display text-xs font-bold tracking-[0.18em] text-white shadow-[0_0_24px_rgba(255,106,0,0.45)] cursor-pointer"
                >
                  <span>GET STARTED</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
