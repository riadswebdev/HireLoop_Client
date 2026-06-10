"use client";

import Image from "next/image";
import { BriefcaseBusiness, Building2, Users, Star } from "lucide-react";

const stats = [
  {
    icon: BriefcaseBusiness,
    number: "50K",
    title: "Active Jobs",
  },
  {
    icon: Building2,
    number: "12K",
    title: "Companies",
  },
  {
    icon: Users,
    number: "2M",
    title: "Job Seekers",
  },
  {
    icon: Star,
    number: "97%",
    title: "Satisfaction Rate",
  },
];

const StatsSection = () => {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* Globe */}

      <div className="absolute inset-x-0 top-0 flex justify-center pointer-events-none">
        <Image
          unoptimized
          src="https://i.ibb.co.com/zWDp59Sf/globe.jpg"
          alt="globe"
          width={1400}
          height={700}
          priority
          className="w-full max-w-[1400px] object-contain opacity-90"
        />
      </div>

      {/* overlay */}

      <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/20 to-black" />

      <div className="relative mx-auto max-w-7xl px-6">
        <h2 className="mx-auto max-w-3xl text-center text-4xl font-light leading-relaxed text-white md:text-6xl">
          Assisting over <span className="font-medium">15,000</span> job seekers
          <br />
          find their dream positions.
        </h2>

        <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/3 backdrop-blur-xl p-8 transition-all duration-300 hover:border-blue-500/40 hover:bg-white/5"
              >
                <Icon size={22} className="text-gray-300" />

                <h3 className="mt-14 text-6xl font-bold text-white">
                  {item.number}
                </h3>

                <p className="mt-5 text-xl text-gray-300">{item.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
