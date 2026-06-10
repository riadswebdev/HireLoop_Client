"use client";

import {
  Search,
  Send,
  BarChart3,
  FileText,
  Building2,
  ShieldCheck,
  Bookmark,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Smart Search",
    description: "Find your ideal job with advanced filters.",
  },
  {
    icon: BarChart3,
    title: "Salary Insights",
    description: "Get real salary data to negotiate confidently.",
  },
  {
    icon: Building2,
    title: "Top Companies",
    description: "Apply to vetted companies that are hiring.",
  },
  {
    icon: Bookmark,
    title: "Saved Jobs",
    description: "Manage apps & favorites on your dashboard.",
  },
  {
    icon: Send,
    title: "One-Click Apply",
    description: "Simplify your job applications for an easier process!",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    description: "Create professional resumes with modern templates.",
  },
  {
    icon: ShieldCheck,
    title: "Skill-Based Matching",
    description: "Discover jobs that match your skills and experience.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth Resources",
    description: "Boost your career with quick interview tips.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="bg-[#090909] py-24">
      <div className="mx-auto max-w-360 px-6">
        {/* Top Label */}

        <div className="flex items-center justify-center gap-3">
          <span className="h-2 w-2 rounded-full bg-violet-500" />

          <span className="uppercase tracking-[0.3em] text-gray-400 text-sm">
            Features Job
          </span>

          <span className="h-2 w-2 rounded-full bg-violet-500" />
        </div>

        {/* Heading */}

        <h2 className="mx-auto mt-6 max-w-3xl text-center text-5xl font-bold leading-tight text-white md:text-6xl">
          Everything you need
          <br />
          to succeed
        </h2>

        {/* Features */}

        <div className="mt-24 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title} className="group flex gap-6 mb-6 h-22">
                {/* Icon */}

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl transition-all duration-300 group-hover:border-violet-500/40 group-hover:-translate-y-1 ">
                  <Icon size={30} className="text-violet-300" />
                </div>

                {/* Content */}

                <div className="h-21">
                  <h3 className="text-lg font-medium text-white line-clamp-1 hover:line-clamp-2">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-base text-gray-400 line-clamp-2 hover:line-clamp-3">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
