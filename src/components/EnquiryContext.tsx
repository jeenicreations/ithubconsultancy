"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface EnquiryOpenOptions {
  service?: string;
  prefillMessage?: string;
  heading?: string;
}

interface EnquiryContextValue {
  isOpen: boolean;
  defaultService: string;
  defaultMessage: string;
  heading: string;
  openEnquiry: (options?: EnquiryOpenOptions) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("IT Training Programs");
  const [defaultMessage, setDefaultMessage] = useState("");
  const [heading, setHeading] = useState("QUICK ENQUIRY");

  const openEnquiry = useCallback((options?: EnquiryOpenOptions) => {
    setDefaultService(options?.service ?? "IT Training Programs");
    setDefaultMessage(options?.prefillMessage ?? "");
    setHeading(options?.heading ?? "QUICK ENQUIRY");
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        isOpen,
        defaultService,
        defaultMessage,
        heading,
        openEnquiry,
        closeEnquiry,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used inside EnquiryProvider");
  }
  return ctx;
}
