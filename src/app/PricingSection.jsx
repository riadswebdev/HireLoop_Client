"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { Check, Sparkles } from "lucide-react";

const plans = {
  monthly: [
    {
      name: "Starter",
      price: "$0",
      description: "Start building your insights hub.",
      featured: false,
      features: [
        "Daily AI match brief (top 5)",
        "Verified salary bands",
        "Company insight dashboard",
        "1-click apply, unlimited",
      ],
    },
    {
      name: "Growth",
      price: "$17",
      description: "Best plan for active job seekers.",
      featured: true,
      features: [
        "Daily AI match brief (top 20)",
        "Verified salary bands",
        "Company insight dashboard",
        "Resume AI review",
      ],
    },
    {
      name: "Premium",
      price: "$99",
      description: "Complete career acceleration suite.",
      featured: false,
      features: [
        "Everything in Growth",
        "Multi-profile portfolios",
        "Shared talent rooms",
        "Recruiter view (read-only)",
      ],
    },
  ],

  yearly: [
    {
      name: "Starter",
      price: "$0",
      description: "Start building your insights hub.",
      featured: false,
      features: [
        "Daily AI match brief (top 5)",
        "Verified salary bands",
        "Company insight dashboard",
        "1-click apply, unlimited",
      ],
    },
    {
      name: "Growth",
      price: "$13",
      description: "Save 25% with yearly billing.",
      featured: true,
      features: [
        "Daily AI match brief (top 20)",
        "Verified salary bands",
        "Company insight dashboard",
        "Resume AI review",
      ],
    },
    {
      name: "Premium",
      price: "$74",
      description: "Save 25% with yearly billing.",
      featured: false,
      features: [
        "Everything in Growth",
        "Multi-profile portfolios",
        "Shared talent rooms",
        "Recruiter view (read-only)",
      ],
    },
  ],
};

export default function PricingSection() {
  const [billing, setBilling] = useState("monthly");

  return (
    <section className="bg-black py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}

        <div className="text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-2 w-2 bg-violet-500"></span>

            <span className="text-xs uppercase tracking-[0.3em] text-gray-400">
              Pricing
            </span>

            <span className="h-2 w-2 bg-violet-500"></span>
          </div>

          <h2 className="mt-6 text-5xl font-bold text-white leading-tight">
            Pay for the leverage,
            <br />
            not the listings
          </h2>

          {/* Toggle */}

          <div className="mt-10 inline-flex rounded-full bg-[#171717] p-1 border border-white/10">
            <button
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2 text-sm transition ${
                billing === "monthly" ? "bg-white text-black" : "text-gray-400"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setBilling("yearly")}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm transition ${
                billing === "yearly" ? "bg-white text-black" : "text-gray-400"
              }`}
            >
              Yearly
              <span className="rounded-full bg-fuchsia-600 px-2 py-0.5 text-[10px] text-white">
                25%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {plans[billing].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 transition duration-300 hover:-translate-y-2 ${
                plan.featured ?
                  "border-white/20 bg-white/6"
                : "border-white/10 bg-[#090909]"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                    <Sparkles size={18} className="text-violet-300" />
                  </div>

                  <h3 className="text-xl text-white">{plan.name}</h3>
                </div>

                <div>
                  <span className="text-5xl font-bold text-white">
                    {plan.price}
                  </span>

                  <span className="text-gray-500 text-sm">/month</span>
                </div>
              </div>

              <p className="mt-8 text-gray-400">{plan.description}</p>

              <div className="mt-8 space-y-5">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-white/10">
                      <Check size={14} />
                    </div>

                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Button
                className={`mt-10 w-full rounded-xl py-7 ${
                  plan.featured ?
                    "bg-white text-black"
                  : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Choose This Plan →
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
