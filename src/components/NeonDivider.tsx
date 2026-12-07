"use client";

import React from "react";

interface NeonDividerProps {
  variant?: "red" | "orange";
  className?: string;
}

export function NeonDivider({
  variant = "red",
  className = "",
}: NeonDividerProps) {
  const isRed = variant === "red";
  return (
    <div
      className={`relative w-full overflow-hidden py-1 ${className}`}
      aria-hidden="true"
    >
      <div className={isRed ? "divider-red-glow" : "divider-orange-glow"} />
      {/* Animated laser pulse */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 h-[2px] w-36 animate-scan-line rounded-full blur-[0.5px] ${
          isRed
            ? "bg-gradient-to-r from-transparent via-[#FF2448] to-[#FF9500]"
            : "bg-gradient-to-r from-transparent via-[#FF9500] to-[#FF2448]"
        }`}
      />
      {/* Center diamond node */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rotate-45 ${
          isRed
            ? "bg-[#FF2448] shadow-[0_0_12px_#FF2448]"
            : "bg-[#FF7900] shadow-[0_0_12px_#FF7900]"
        }`}
      />
    </div>
  );
}
