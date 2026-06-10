"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="relative overflow-hidden bg-black py-24  lg:py-32">
      {/* Background Image */}

      <Image
        unoptimized
        src="https://i.ibb.co.com/21f96WNB/cta-bg.png"
        alt="CTA Background"
        fill
        priority
        className="object-cover object-top bg-black rounded-t-full pt-10"
      />

      {/* Dark Overlay */}

      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black to-transparent" />

      {/* Purple Glow */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#5b4dff55,transparent_60%)]" />

      {/* Content */}

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <h2 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
          Your next role is
          <br />
          already looking for you
        </h2>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-300 md:text-xl">
          Build a profile in three minutes. The matches start arriving tomorrow
          morning.
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Button
            as={Link}
            href="/register"
            radius="lg"
            size="lg"
            endContent={<ArrowRight size={18} />}
            className="h-14 px-8 bg-white text-black font-semibold hover:scale-105 transition-transform"
          >
            Create a free account
          </Button>

          <Button
            as={Link}
            href="/pricing"
            radius="lg"
            size="lg"
            variant="bordered"
            className="h-14 px-8 border-white/20 bg-black/30 text-white backdrop-blur-md hover:bg-white/10"
          >
            View pricing
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
