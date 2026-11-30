"use client";

import { motion } from "framer-motion";
import { Linkedin, ArrowUpRight, ArrowUp } from "lucide-react";
import Image from "next/image";
import logo from "@/public/logo-white.png";
import {
  containerVariants,
  fadeUpVariants,
  viewportConfig,
  trackSpotlight,
  scrollToId,
} from "@/lib/motion";

const NAVIGATE = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#services" },
  { label: "Why Dominare", href: "#why" },
  { label: "Products", href: "#products" },
  { label: "Clients", href: "#clients" },
  { label: "Contact", href: "#contact" },
];

const SOLUTIONS = [
  "Custom Applications",
  "Hive ERP",
  "Hive HMS",
  "Salon Management",
  "Hive Pharmacy",
  "Dominare Infra Services",
  "Vision Digital Boards",
];

const OFFICES = [
  { country: "India", city: "Hyderabad · Headquarters" },
  { country: "Sri Lanka", city: "Regional presence" },
  { country: "UAE", city: "Dubai" },
  { country: "United Kingdom", city: "Regional presence" },
];

const SOCIAL = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/dominare-tech-pvt-ltd/" },
];

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-silver-500 mb-6">
      {children}
    </h4>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[#040508] overflow-hidden">
      {/* top hairline glow */}
      <div className="hairline" />
      <div
        className="absolute inset-x-0 top-0 h-[500px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 0%, rgba(70,85,214,0.14), transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* CTA band */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="py-16 sm:py-24 lg:py-32 grid lg:grid-cols-12 gap-10 items-end border-b border-white/[0.07]"
        >
          <div className="lg:col-span-8">
            <motion.span variants={fadeUpVariants} className="eyebrow mb-8 inline-flex">
              Start a project
            </motion.span>
            <motion.h2
              variants={fadeUpVariants}
              className="font-semibold tracking-[-0.045em] leading-[0.95] text-silver-50"
              style={{ fontSize: "clamp(2.75rem, 7vw, 6rem)" }}
            >
              Let&rsquo;s build
              <br />
              what&rsquo;s{" "}
              <span className="font-display italic tracking-normal text-silver-sheen pr-2">next.</span>
            </motion.h2>
          </div>
          <motion.div variants={fadeUpVariants} className="lg:col-span-4 flex flex-col gap-5 lg:items-end">
            <button onClick={() => scrollToId("#contact")} className="btn-silver group !py-4 !px-8">
              Book a consultation
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <a
              href="mailto:support@dominaretech.com"
              className="link-draw text-silver-300 hover:text-white transition-colors"
            >
              support@dominaretech.com
            </a>
          </motion.div>
        </motion.div>

        {/* Columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="py-14 sm:py-20 grid grid-cols-2 lg:grid-cols-12 gap-x-6 sm:gap-x-8 gap-y-12 sm:gap-y-14"
        >
          <motion.div variants={fadeUpVariants} className="col-span-2 lg:col-span-4">
            <Image src={logo} alt="Dominare Tech Pvt Ltd" className="h-14 w-auto mb-6" />
            <p className="text-silver-400 text-sm leading-relaxed max-w-xs mb-8">
              Engineering tomorrow. Building intelligent digital enterprises with
              technology crafted to scale.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`Dominare on ${label}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-silver-400 hover:text-ink hover:bg-silver-100 hover:border-transparent transition-all duration-500"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="lg:col-span-2">
            <ColumnTitle>Navigate</ColumnTitle>
            <ul className="space-y-3.5">
              {NAVIGATE.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(link.href);
                    }}
                    className="link-draw text-silver-300 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="lg:col-span-3">
            <ColumnTitle>Solutions</ColumnTitle>
            <ul className="space-y-3.5">
              {SOLUTIONS.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId("#services");
                    }}
                    className="link-draw text-silver-300 hover:text-white text-sm transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={fadeUpVariants} className="col-span-2 lg:col-span-3">
            <ColumnTitle>Presence</ColumnTitle>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-4 mb-8">
              {OFFICES.map((o) => (
                <li key={o.country} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rotate-45 bg-gradient-to-br from-white to-silver-500 flex-shrink-0" />
                  <span>
                    <span className="block text-silver-100 text-sm">{o.country}</span>
                    <span className="block text-silver-500 text-xs">{o.city}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a href="tel:+918688361839" className="link-draw text-silver-300 hover:text-white text-sm transition-colors">
              +91 86883 61839
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Giant wordmark — outlined, lit silver under the cursor */}
      <div
        onMouseMove={trackSpotlight}
        className="relative select-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative max-w-[1600px] mx-auto px-4">
          <div
            className="font-semibold tracking-[-0.06em] leading-[0.78] text-center whitespace-nowrap text-transparent"
            style={{
              fontSize: "clamp(3.5rem, 17vw, 17rem)",
              WebkitTextStroke: "1px rgba(255,255,255,0.09)",
            }}
          >
            DOMINARE
          </div>
          <div
            className="absolute inset-0 px-4 font-semibold tracking-[-0.06em] leading-[0.78] text-center whitespace-nowrap text-silver"
            style={{
              fontSize: "clamp(3.5rem, 17vw, 17rem)",
              WebkitMaskImage:
                "radial-gradient(280px circle at var(--mx, 50%) var(--my, 120%), #000 0%, transparent 70%)",
              maskImage:
                "radial-gradient(280px circle at var(--mx, 50%) var(--my, 120%), #000 0%, transparent 70%)",
            }}
          >
            DOMINARE
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#040508] to-transparent pointer-events-none" />
      </div>

      {/* Bottom bar */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="border-t border-white/[0.07] py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-silver-600 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} Dominare Tech Pvt Ltd. All rights reserved.
          </p>
          <button
            onClick={() => scrollToId("#home")}
            className="group flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-silver-400 hover:text-white transition-colors"
          >
            Back to top
            <span className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/40 transition-colors">
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
