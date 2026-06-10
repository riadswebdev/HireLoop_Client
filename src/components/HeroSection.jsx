"use client";

import Link from "next/link";
import { Search, MapPin, BriefcaseBusiness } from "lucide-react";

const trendingJobs = ["Product Designer", "AI Engineering", "Dev-ops Engineer"];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* top glow */}

      <div className="absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,#4338ca30,transparent_70%)]" />

      <div className="relative mx-auto flex w-full max-w-196 flex-col items-center">
        {/* Badge */}

        <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#111111]/90 px-6 py-3 backdrop-blur-xl">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-r from-orange-500 to-amber-500">
            <BriefcaseBusiness size={15} className="text-white" />
          </div>

          <span className="font-bold text-white">50,000+</span>

          <span className="uppercase tracking-[0.25em] text-gray-500">
            New Jobs This Month
          </span>
        </div>

        {/* Title */}

        <h1 className="text-center text-5xl font-bold leading-tight text-white md:text-6xl">
          Find Your Dream Job Today
        </h1>

        {/* Description */}

        <p className="mt-7 max-w-190 text-center text-xl leading-9 text-gray-400">
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role — faster.
        </p>

        {/* Search */}

        <div className="mt-14 flex w-full items-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b]">
          <div className="flex flex-1 items-center gap-3 px-6 py-6">
            <Search size={22} className="text-white" />

            <input
              type="text"
              placeholder="Job title, skill or company"
              className="w-full bg-transparent text-lg text-white outline-none placeholder:text-gray-500"
            />
          </div>

          <div className="hidden h-10 w-px bg-white/10 md:block" />

          <div className="flex flex-1 items-center gap-3 px-6 py-6">
            <MapPin size={22} className="text-white" />

            <input
              type="text"
              placeholder="Location or Remote"
              className="w-full bg-transparent text-lg text-white outline-none placeholder:text-gray-500"
            />
          </div>

          <button className="m-2 flex h-14 w-14 items-center justify-center rounded-xl bg-[#605BFF] transition hover:scale-105">
            <Search size={24} className="text-white" />
          </button>
        </div>

        {/* Trending */}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-lg text-gray-500">Trending Position</span>

          {trendingJobs.map((item) => (
            <Link
              key={item}
              href="/jobs"
              className="rounded-full border border-white/10 bg-[#1a1a1a] px-5 py-2 text-sm text-gray-300 transition hover:bg-[#2a2a2a]"
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
