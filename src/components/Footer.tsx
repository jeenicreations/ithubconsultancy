"use client";

import React from "react";
import Link from "next/link";
import {
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, WHATSAPP_URL } from "@/data/site-data";
import { NeonDivider } from "@/components/NeonDivider";

const FOOTER_SERVICES = [
  { label: "IT Training", href: "/training" },
  { label: "Placement Assistance", href: "/placements" },
  { label: "IT Jobs", href: "/jobs?category=IT" },
  { label: "Non-IT Jobs", href: "/jobs?category=Non-IT" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    icon: Facebook,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: Linkedin,
  },
  {
    name: "WhatsApp",
    href: WHATSAPP_URL,
    icon: MessageCircle,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com",
    icon: Youtube,
  },
];

export function Footer() {
  return (
    <footer className="relative bg-[#080808] pt-4 pb-28 sm:pb-24">
      <NeonDivider variant="red" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6A00]/60 bg-gradient-to-br from-[#FF6A00]/25 to-[#FF2448]/20 shadow-[0_0_16px_rgba(255,106,0,0.3)]">
                <span className="font-display text-sm font-extrabold text-white">
                  IT<span className="text-[#FF7900]">H</span>
                </span>
              </div>
              <span className="font-display text-sm font-extrabold tracking-[0.12em] text-white">
                IT HUB CONSULTANCY{" "}
                <span className="text-[#FF6A00]">BANGALORE</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#C6C6C6]">
              Empowering careers through training and placement opportunities.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6A00]/35 bg-[#151515] text-[#C6C6C6] transition-all duration-300 hover:border-[#FF7900] hover:bg-[#FF6A00]/20 hover:text-white hover:shadow-[0_0_18px_rgba(255,106,0,0.45)]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.22em] text-[#FF7900] uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm text-[#C6C6C6] hover:text-white transition-colors group"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF2448] opacity-70 group-hover:bg-[#FF7900] group-hover:opacity-100 transition-all" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.22em] text-[#FF7900] uppercase mb-5">
              Services
            </h3>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-sm text-[#C6C6C6] hover:text-white transition-colors group"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6A00] opacity-70 group-hover:opacity-100 transition-all" />
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xs font-bold tracking-[0.22em] text-[#FF7900] uppercase mb-5">
              Contact
            </h3>
            <ul className="space-y-4 text-sm text-[#C6C6C6]">
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FF7900] mt-0.5" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-start gap-3 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#FF7900] mt-0.5" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#FF2448] mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#C6C6C6]">{COMPANY_INFO.copyright}</p>
          <p className="text-xs text-[#C6C6C6]">
            Designed with <span className="text-[#FF2448]">❤️</span> for your
            success.
          </p>
        </div>
      </div>
    </footer>
  );
}
