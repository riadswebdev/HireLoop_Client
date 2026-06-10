"use client";

import Link from "next/link";

import { Button, Input } from "@heroui/react";
import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import { FaFacebook } from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";
import { BsTwitter } from "react-icons/bs";
import { GiThunderBlade } from "react-icons/gi";

const productLinks = [
  {
    title: "Browse Jobs",
    href: "/jobs",
  },
  {
    title: "Companies",
    href: "/companies",
  },
  {
    title: "Recruiters",
    href: "/recruiters",
  },
  {
    title: "Salary Insights",
    href: "/salary",
  },
];

const companyLinks = [
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Career Library",
    href: "/career-library",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

const resourceLinks = [
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Help Center",
    href: "/help",
  },
  {
    title: "Privacy Policy",
    href: "/privacy",
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      {/* Background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1d4ed820,transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-14 lg:grid-cols-4">
          {/* Left */}

          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-r from-blue-500 to-violet-600">
                <BriefcaseBusiness size={24} />
              </div>

              <div>
                <h2 className="text-3xl font-bold">HireLoop</h2>

                <p className="text-sm text-gray-400">AI Hiring Platform</p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm leading-8 text-gray-400">
              Discover your dream career, connect with top companies, and hire
              exceptional talent with one modern platform.
            </p>

            <div className="mt-8 flex gap-3">
              <Link
                href="#"
                className="rounded-xl bg-white/5 p-3 transition hover:bg-blue-600"
              >
                <FaFacebook size={18} />
              </Link>

              <Link
                href="#"
                className="rounded-xl bg-white/5 p-3 transition hover:bg-blue-600"
              >
                <LiaLinkedin size={18} />
              </Link>

              <Link
                href="#"
                className="rounded-xl bg-white/5 p-3 transition hover:bg-blue-600"
              >
                <BsTwitter size={18} />
              </Link>

              <Link
                href="#"
                className="rounded-xl bg-white/5 p-3 transition hover:bg-blue-600"
              >
                <GiThunderBlade size={18} />
              </Link>
            </div>
          </div>

          {/* Product */}

          <div>
            <h3 className="mb-5 text-lg font-semibold">Product</h3>

            <div className="space-y-4">
              {productLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="block text-gray-400 transition hover:text-white"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}

          <div>
            <h3 className="mb-5 text-lg font-semibold">Company</h3>

            <div className="space-y-4">
              {companyLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="block text-gray-400 transition hover:text-white"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter */}

          <div>
            <h3 className="text-lg font-semibold">Stay Updated</h3>

            <p className="mt-4 text-gray-400">
              Get the latest jobs and hiring insights directly to your inbox.
            </p>

            <div className="mt-6 space-y-3">
              <Input
                placeholder="Enter your email"
                variant="bordered"
                className="bg-white/5 border-white/10 w-full"
              />

              <Button
                endContent={<ArrowRight size={18} />}
                className="w-full bg-linear-to-r from-blue-600 to-violet-600 text-white"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="my-12 h-px bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-5 text-sm text-gray-500 md:flex-row">
          <p>© {new Date().getFullYear()} HireLoop. All rights reserved.</p>

          <div className="flex gap-8">
            <Link href="/terms">Terms</Link>

            <Link href="/privacy">Privacy</Link>

            <Link href="/cookies">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
