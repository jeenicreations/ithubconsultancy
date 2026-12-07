import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { EnquiryProvider } from "@/components/EnquiryContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SideBeams } from "@/components/SideBeams";
import { QuickEnquiryWidget } from "@/components/QuickEnquiryWidget";
import { WhatsAppNeonLabel } from "@/components/WhatsAppNeonLabel";

const orbitron = localFont({
  src: "./fonts/orbitron.woff2",
  variable: "--font-orbitron",
  weight: "400 900",
  display: "swap",
});

const audiowide = localFont({
  src: "./fonts/audiowide.woff2",
  variable: "--font-audiowide",
  weight: "400",
  display: "swap",
});

const rajdhani = localFont({
  src: [
    { path: "./fonts/rajdhani-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/rajdhani-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/rajdhani-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/rajdhani-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-rajdhani",
  display: "swap",
});

const exo2 = localFont({
  src: "./fonts/exo2.woff2",
  variable: "--font-exo2",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "IT HUB CONSULTANCY BANGALORE | IT Training, Placement & Jobs",
    template: "%s | IT HUB CONSULTANCY BANGALORE",
  },
  description:
    "IT Hub Consultancy Bangalore provides industry-oriented training and placement assistance for both IT and Non-IT domains, career guidance, and interview preparation.",
  keywords: [
    "IT Hub Consultancy Bangalore",
    "IT Training Bangalore",
    "Placement Assistance Bangalore",
    "IT Jobs Bangalore",
    "Non-IT Jobs Bangalore",
    "Interview Preparation",
    "Career Guidance",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${audiowide.variable} ${rajdhani.variable} ${exo2.variable} dark`}
    >
      <body className="min-h-screen flex flex-col bg-[#080808] text-white selection:bg-[#FF6A00] selection:text-white">
        <EnquiryProvider>
          <SideBeams />
          <Navbar />
          <main className="flex-1 pt-18 sm:pt-20">{children}</main>
          <Footer />
          <QuickEnquiryWidget />
          <WhatsAppNeonLabel />
        </EnquiryProvider>
      </body>
    </html>
  );
}
