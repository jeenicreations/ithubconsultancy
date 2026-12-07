"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { GLASS_CARDS, GlassCardItem } from "@/data/site-data";
import { useEnquiry } from "@/components/EnquiryContext";

type SlotPosition = {
  xPercent: number;
  yPx: number;
  scale: number;
  rotateY: number;
  zIndex: number;
  opacity: number;
  blurPx: number;
};

function getSlotForOffset(
  signedOffset: number,
  isMobile: boolean
): SlotPosition {
  // signedOffset in {-2, -1, 0, 1, 2, 3}
  switch (signedOffset) {
    case 0:
      return {
        xPercent: 0,
        yPx: 0,
        scale: 1,
        rotateY: 0,
        zIndex: 40,
        opacity: 1,
        blurPx: 0,
      };
    case 1:
      return {
        xPercent: isMobile ? 54 : 68,
        yPx: isMobile ? 12 : 16,
        scale: isMobile ? 0.82 : 0.84,
        rotateY: isMobile ? -14 : -22,
        zIndex: 30,
        opacity: isMobile ? 0.65 : 0.84,
        blurPx: 0.5,
      };
    case -1:
      return {
        xPercent: isMobile ? -54 : -68,
        yPx: isMobile ? 12 : 16,
        scale: isMobile ? 0.82 : 0.84,
        rotateY: isMobile ? 14 : 22,
        zIndex: 30,
        opacity: isMobile ? 0.65 : 0.84,
        blurPx: 0.5,
      };
    case 2:
      return {
        xPercent: isMobile ? 26 : 38,
        yPx: 28,
        scale: 0.68,
        rotateY: -28,
        zIndex: 18,
        opacity: isMobile ? 0.16 : 0.34,
        blurPx: 1.5,
      };
    case -2:
      return {
        xPercent: isMobile ? -26 : -38,
        yPx: 28,
        scale: 0.68,
        rotateY: 28,
        zIndex: 18,
        opacity: isMobile ? 0.16 : 0.34,
        blurPx: 1.5,
      };
    default:
      // Directly behind active card (offset === 3)
      return {
        xPercent: 0,
        yPx: 36,
        scale: 0.56,
        rotateY: 0,
        zIndex: 10,
        opacity: 0.14,
        blurPx: 2,
      };
  }
}

function getCircularOffset(index: number, active: number, total: number) {
  const diff = (index - active + total) % total;
  if (diff <= 3) return diff;
  return diff - total; // maps 4 -> -2, 5 -> -1
}

export function InteractiveGlassCarousel() {
  const { openEnquiry } = useEnquiry();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [isPausedByInteraction, setIsPausedByInteraction] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const total = GLASS_CARDS.length;

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isAutoplay || isPausedByInteraction) return;
    const timer = setInterval(goNext, 4800);
    return () => clearInterval(timer);
  }, [isAutoplay, isPausedByInteraction, goNext]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setIsPausedByInteraction(true);
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setIsPausedByInteraction(true);
      goPrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    setIsPausedByInteraction(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const renderCTA = (card: GlassCardItem, isActive: boolean) => {
    const baseClass =
      "group/btn relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#FF9500]/80 bg-gradient-to-r from-[#FF6A00]/35 via-[#C74700]/40 to-[#FF2448]/30 px-5 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-white shadow-[0_0_22px_rgba(255,106,0,0.45)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#FFB15C] hover:shadow-[0_0_32px_rgba(255,149,0,0.75)]";

    if (!isActive) {
      return (
        <span className={`${baseClass} pointer-events-none opacity-80`}>
          <span>{card.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#FF9500]" />
        </span>
      );
    }

    if (card.actionType === "enquiry") {
      return (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openEnquiry({
              service: "Interview Preparation",
              heading: "INTERVIEW PREPARATION ENQUIRY",
            });
          }}
          className={`${baseClass} cursor-pointer`}
        >
          <span>{card.ctaLabel}</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#FF9500] transition-transform group-hover/btn:translate-x-1" />
        </button>
      );
    }

    return (
      <Link
        href={card.ctaHref}
        onClick={(e) => e.stopPropagation()}
        className={baseClass}
      >
        <span>{card.ctaLabel}</span>
        <ArrowRight className="h-3.5 w-3.5 text-[#FF9500] transition-transform group-hover/btn:translate-x-1" />
      </Link>
    );
  };

  return (
    <section
      id="interactive-showcase"
      className="relative py-16 sm:py-24 overflow-hidden"
      aria-label="Core Services 3D Interactive Carousel"
      onMouseEnter={() => setIsPausedByInteraction(true)}
      onMouseLeave={() => setIsPausedByInteraction(false)}
      onFocus={() => setIsPausedByInteraction(true)}
      onBlur={() => setIsPausedByInteraction(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Ambient radial lighting */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[760px] rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,106,0,0.6) 0%, rgba(255,36,72,0.35) 45%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF2448]/50 bg-[#FF2448]/10 px-3.5 py-1.5 font-display text-[11px] font-bold tracking-[0.22em] text-[#FF9500] uppercase mb-3">
              <Sparkles className="h-3.5 w-3.5 text-[#FF2448]" />
              <span>INTERACTIVE 3D GLASS ECOSYSTEM</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-wide text-white">
              EXPLORE OUR{" "}
              <span className="text-[#FF6A00] text-glow-orange">
                6 CAREER PILLARS
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#C6C6C6]">
              Navigate through our training, placement assistance, IT &amp;
              Non-IT job tracks, career guidance, and interview preparation.
            </p>
          </div>

          {/* Slide Counter & Autoplay Control */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <div className="flex items-center gap-2 rounded-full border border-[#FF6A00]/40 bg-[#151515]/90 px-4 py-2 backdrop-blur-md">
              <span className="font-display text-sm font-extrabold text-[#FF9500]">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-xs text-[#C6C6C6]">/</span>
              <span className="font-display text-xs font-bold text-[#C6C6C6]">
                {String(total).padStart(2, "0")}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsAutoplay((prev) => !prev)}
              aria-label={isAutoplay ? "Pause carousel autoplay" : "Play carousel autoplay"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FF6A00]/40 bg-[#151515]/90 text-white hover:border-[#FF9500] hover:text-[#FF9500] transition-colors cursor-pointer"
            >
              {isAutoplay ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="relative h-[470px] sm:h-[510px] md:h-[530px] w-full flex items-center justify-center select-none touch-pan-y"
          style={{ perspective: "1600px" }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {GLASS_CARDS.map((card, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const slot = getSlotForOffset(offset, isMobile);
            const isActive = offset === 0;

            return (
              <motion.article
                key={card.id}
                onClick={() => {
                  if (!isActive) {
                    setIsPausedByInteraction(true);
                    setActiveIndex(idx);
                  }
                }}
                animate={{
                  x: `${slot.xPercent}%`,
                  y: slot.yPx,
                  scale: slot.scale,
                  rotateY: slot.rotateY,
                  opacity: slot.opacity,
                  filter: `blur(${slot.blurPx}px)`,
                }}
                whileHover={
                  isActive
                    ? { y: -6, scale: 1.015 }
                    : { scale: slot.scale + 0.03, opacity: Math.min(1, slot.opacity + 0.14) }
                }
                transition={{
                  type: "spring",
                  stiffness: 210,
                  damping: 25,
                  mass: 0.9,
                }}
                style={{
                  zIndex: slot.zIndex,
                  transformStyle: "preserve-3d",
                }}
                className={`absolute w-[82vw] max-w-[340px] sm:w-[440px] sm:max-w-none md:w-[500px] lg:w-[540px] h-[420px] sm:h-[460px] rounded-[28px] overflow-hidden ${
                  isActive ? "cursor-default" : "cursor-pointer"
                }`}
                aria-hidden={!isActive}
              >
                {/* Background Image Layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#231208] via-[#151515] to-[#080808]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 82vw, 540px"
                    className="object-cover transition-transform duration-700 ease-out"
                    loading="eager"
                    priority={idx < 2}
                  />
                  {/* Dark Transparent Image Overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(8,8,8,0.48) 0%, rgba(12,12,12,0.72) 45%, rgba(8,8,8,0.95) 100%)",
                    }}
                  />
                </div>

                {/* Neon Orange Border & Red Corner Highlights */}
                <div
                  className={`pointer-events-none absolute inset-0 rounded-[28px] transition-all duration-500 ${
                    isActive
                      ? "border-2 border-[#FF7900]/90 shadow-[0_25px_70px_rgba(0,0,0,0.88),0_0_40px_rgba(255,106,0,0.42),inset_0_0_24px_rgba(255,121,0,0.18)]"
                      : "border border-[#FF6A00]/45 shadow-[0_18px_48px_rgba(0,0,0,0.8)]"
                  }`}
                />

                {/* Glass Reflections (Diagonal Sheen + Top Edge Highlight) */}
                <div
                  className="pointer-events-none absolute -top-24 -left-24 h-64 w-96 rotate-[-22deg] bg-gradient-to-b from-white/18 via-white/5 to-transparent blur-sm"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF2448] to-[#FF9500] shadow-[0_0_14px_#FF2448]"
                  aria-hidden="true"
                />

                {/* Card Content Structure */}
                <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
                  {/* Top Row: Orange Category Badge + Red Decorative Accent + Floating Labels */}
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#FF7900]/80 bg-[#FF6A00]/25 px-3.5 py-1 font-display text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-[#FF9500] backdrop-blur-md shadow-[0_0_16px_rgba(255,106,0,0.3)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF2448] shadow-[0_0_8px_#FF2448]" />
                        <span>
                          {card.badge} • {card.category}
                        </span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        <span className="h-[2px] w-6 bg-[#FF2448] shadow-[0_0_8px_#FF2448]" />
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#FF7900]" />
                      </div>
                    </div>

                    {/* Floating Frosted Glass Labels */}
                    <div className="flex flex-wrap gap-2">
                      {card.labels.map((label) => (
                        <span
                          key={label}
                          className="rounded-lg border border-white/20 bg-white/[0.08] px-2.5 py-1 font-tech text-[10px] sm:text-[11px] font-bold tracking-[0.16em] text-white backdrop-blur-md shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Frosted Glass Panel */}
                  <div className="relative rounded-2xl border border-white/15 bg-[#0C0C0C]/72 p-4 sm:p-5 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)]">
                    {/* Red decorative hairline inside glass card */}
                    <div className="mb-3 h-[1px] w-full bg-gradient-to-r from-[#FF2448] via-[#FF6A00]/70 to-transparent" />

                    <h3 className="font-display text-lg sm:text-2xl font-extrabold tracking-wide text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#C6C6C6] line-clamp-3">
                      {card.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      {renderCTA(card, isActive)}
                      <span className="hidden sm:inline-block font-display text-[10px] font-bold tracking-[0.2em] text-[#FF2448]">
                        0{idx + 1}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}

          {/* Left / Right Floating Navigation Arrows */}
          <button
            type="button"
            onClick={() => {
              setIsPausedByInteraction(true);
              goPrev();
            }}
            aria-label="Previous card"
            className="absolute left-1 sm:left-4 z-50 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#FF7900]/70 bg-[#151515]/85 text-white backdrop-blur-xl shadow-[0_0_24px_rgba(255,106,0,0.35)] transition-all hover:scale-110 hover:border-[#FF9500] hover:bg-[#FF6A00]/30 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 text-[#FF9500]" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPausedByInteraction(true);
              goNext();
            }}
            aria-label="Next card"
            className="absolute right-1 sm:right-4 z-50 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#FF7900]/70 bg-[#151515]/85 text-white backdrop-blur-xl shadow-[0_0_24px_rgba(255,106,0,0.35)] transition-all hover:scale-110 hover:border-[#FF9500] hover:bg-[#FF6A00]/30 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 text-[#FF9500]" />
          </button>
        </div>

        {/* Pagination Dots + Card Quick Selector */}
        <div className="mt-6 flex flex-col items-center gap-4">
          <div
            className="flex items-center gap-2.5"
            role="tablist"
            aria-label="Select service card"
          >
            {GLASS_CARDS.map((card, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${card.title}`}
                  onClick={() => {
                    setIsPausedByInteraction(true);
                    setActiveIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? "w-10 bg-gradient-to-r from-[#FF6A00] via-[#FF9500] to-[#FF2448] shadow-[0_0_14px_rgba(255,106,0,0.85)]"
                      : "w-2.5 bg-white/25 hover:bg-[#FF7900]/65"
                  }`}
                />
              );
            })}
          </div>
          <p className="font-tech text-xs tracking-[0.18em] uppercase text-[#C6C6C6]">
            Swipe, drag, or use arrow keys to explore all 6 programs
          </p>
        </div>
      </div>
    </section>
  );
}
