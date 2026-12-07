"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  Info,
  MapPin,
  Search,
  Wallet,
} from "lucide-react";
import { JOB_ROLE_TRACKS, JobRoleTrack } from "@/data/site-data";
import { NeonDivider } from "@/components/NeonDivider";
import { useEnquiry } from "@/components/EnquiryContext";

function JobsPortalInner({
  initialCategory,
}: {
  initialCategory: "All" | "IT" | "Non-IT";
}) {
  const { openEnquiry } = useEnquiry();

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"All" | "IT" | "Non-IT">(
    initialCategory
  );
  const [locationFilter, setLocationFilter] = useState<
    "All" | JobRoleTrack["workMode"]
  >("All");
  const [experienceFilter, setExperienceFilter] = useState<
    "All" | JobRoleTrack["experienceBand"]
  >("All");

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JOB_ROLE_TRACKS.filter((job) => {
      if (categoryFilter !== "All" && job.category !== categoryFilter) {
        return false;
      }
      if (locationFilter !== "All" && job.workMode !== locationFilter) {
        return false;
      }
      if (
        experienceFilter !== "All" &&
        job.experienceBand !== experienceFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q) ||
        job.eligibility.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, categoryFilter, locationFilter, experienceFilter]);

  const handleApply = (job: JobRoleTrack) => {
    openEnquiry({
      service:
        job.category === "IT"
          ? "IT Job Opportunities"
          : "Non-IT Job Opportunities",
      heading: `APPLY / ENQUIRE: ${job.title.toUpperCase()}`,
      prefillMessage: `Hello IT Hub Consultancy Bangalore, I am interested in "${job.title}" (${job.category} - ${job.workMode}, Experience: ${job.experience}). Please share verified active openings and interview schedule.`,
    });
  };

  return (
    <div className="bg-[#080808] min-h-screen pb-20">
      {/* Header */}
      <section className="relative py-14 sm:py-20 overflow-hidden bg-cyber-grid">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[680px] rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,106,0,0.6) 0%, rgba(255,36,72,0.3) 55%, transparent 75%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6A00]/50 bg-[#FF6A00]/10 px-4 py-1.5 font-display text-[11px] font-bold tracking-[0.22em] text-[#FF9500] uppercase mb-4">
            <Briefcase className="h-3.5 w-3.5 text-[#FF2448]" />
            <span>IT &amp; NON-IT CAREER PORTAL</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-wide text-white">
            JOB{" "}
            <span className="text-[#FF6A00] text-glow-orange">
              OPPORTUNITIES
            </span>
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-[#C6C6C6]">
            Browse IT and Non-IT hiring tracks supported by our Bangalore
            placement desk and submit an application enquiry for verified live
            openings.
          </p>
        </div>
      </section>

      <NeonDivider variant="red" />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        {/* Transparency Banner */}
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#FF7900]/45 bg-[#FF6A00]/10 p-4 text-xs sm:text-sm text-[#C6C6C6]">
          <Info className="h-4 w-4 text-[#FF9500] shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">
              Verified Openings Policy:
            </strong>{" "}
            We do not list unverified or fabricated vacancies. The tracks below
            represent active IT &amp; Non-IT domains we place into — click{" "}
            <span className="text-[#FF9500] font-semibold">Apply Now</span> or
            call <span className="text-white font-semibold">8639225419</span>{" "}
            to receive current verified employer interviews matching your profile.
          </p>
        </div>

        {/* Search & Filters Bar */}
        <div className="glass-dark rounded-3xl p-5 sm:p-6 mb-10 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Search */}
            <div className="lg:col-span-5 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#FF7900]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search job title, skills, or eligibility..."
                aria-label="Search jobs"
                className="w-full rounded-xl border border-white/15 bg-[#151515] pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#FF7900] focus:outline-none"
              />
            </div>

            {/* Category */}
            <div className="lg:col-span-2">
              <select
                aria-label="Filter by category"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as "All" | "IT" | "Non-IT")
                }
                className="w-full rounded-xl border border-white/15 bg-[#151515] px-3.5 py-3 text-sm text-white focus:border-[#FF7900] focus:outline-none"
              >
                <option value="All">All Domains (IT &amp; Non-IT)</option>
                <option value="IT">IT Jobs</option>
                <option value="Non-IT">Non-IT Jobs</option>
              </select>
            </div>

            {/* Location / Mode */}
            <div className="lg:col-span-3">
              <select
                aria-label="Filter by location or work mode"
                value={locationFilter}
                onChange={(e) =>
                  setLocationFilter(
                    e.target.value as "All" | JobRoleTrack["workMode"]
                  )
                }
                className="w-full rounded-xl border border-white/15 bg-[#151515] px-3.5 py-3 text-sm text-white focus:border-[#FF7900] focus:outline-none"
              >
                <option value="All">All Bangalore / Work Modes</option>
                <option value="Bangalore Onsite">Bangalore Onsite</option>
                <option value="Hybrid">Hybrid (Bangalore)</option>
                <option value="Remote">Remote</option>
              </select>
            </div>

            {/* Experience */}
            <div className="lg:col-span-2">
              <select
                aria-label="Filter by experience"
                value={experienceFilter}
                onChange={(e) =>
                  setExperienceFilter(
                    e.target.value as "All" | JobRoleTrack["experienceBand"]
                  )
                }
                className="w-full rounded-xl border border-white/15 bg-[#151515] px-3.5 py-3 text-sm text-white focus:border-[#FF7900] focus:outline-none"
              >
                <option value="All">Any Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0-2 Years">0–2 Years</option>
                <option value="2-5 Years">2–5 Years</option>
              </select>
            </div>
          </div>
        </div>

        {/* Job Cards Grid */}
        {filteredJobs.length === 0 ? (
          <div className="glass-dark rounded-3xl p-10 text-center space-y-4">
            <p className="font-display text-lg font-bold text-white">
              No matching role tracks found
            </p>
            <p className="text-sm text-[#C6C6C6]">
              Reset filters or submit your resume enquiry directly to our
              Bangalore placement desk.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("All");
                setLocationFilter("All");
                setExperienceFilter("All");
              }}
              className="rounded-full border border-[#FF7900] bg-[#FF6A00]/20 px-6 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-white cursor-pointer"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredJobs.map((job, idx) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="glass-dark glass-dark-hover relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 overflow-hidden"
              >
                <div className="absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-[#FF2448] via-[#FF7900] to-transparent" />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="rounded-full border border-[#FF7900]/65 bg-[#FF6A00]/20 px-3 py-1 font-display text-[10px] font-bold tracking-[0.16em] text-[#FF9500]">
                      {job.category} SECTOR
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-tech text-xs font-semibold text-white">
                      {job.workMode}
                    </span>
                  </div>

                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
                    {job.title}
                  </h2>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#C6C6C6]">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-[#FF7900] shrink-0" />
                      <span>{job.companyName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#FF2448] shrink-0" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wallet className="h-4 w-4 text-[#FF9500] shrink-0" />
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-[#FF7900] shrink-0" />
                      <span>Experience: {job.experience}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-start gap-2 text-xs text-white/85">
                    <GraduationCap className="h-4 w-4 text-[#FF9500] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#FF9500]">Eligibility:</strong>{" "}
                      {job.eligibility}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#C6C6C6]">
                    {job.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => handleApply(job)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#FF9500] bg-gradient-to-r from-[#FF6A00]/35 via-[#C74700]/40 to-[#FF2448]/30 px-6 py-2.5 font-display text-xs font-extrabold tracking-[0.16em] text-white shadow-[0_0_20px_rgba(255,106,0,0.35)] hover:shadow-[0_0_28px_rgba(255,149,0,0.65)] transition-all cursor-pointer"
                  >
                    <span>APPLY NOW</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FF9500]" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function JobsPortalContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category");
  const resolvedCategory: "All" | "IT" | "Non-IT" =
    initialCat === "IT" || initialCat === "Non-IT" ? initialCat : "All";

  return (
    <JobsPortalInner key={resolvedCategory} initialCategory={resolvedCategory} />
  );
}

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#080808] flex items-center justify-center text-sm font-display text-[#FF9500]">
          LOADING JOB PORTAL...
        </div>
      }
    >
      <JobsPortalContent />
    </Suspense>
  );
}
