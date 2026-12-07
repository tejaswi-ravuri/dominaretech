"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import logo from "@/public/logo-white.png";
import { EASE, scrollToId } from "@/lib/motion";
import { openDemo } from "@/components/ui/DemoRequest";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Solutions", href: "#services" },
  // { label: "Industries", href: "#industries" },
  { label: "Why Us", href: "#why" },
  { label: "Products", href: "#products" },
  { label: "Innovation", href: "#tech-stack" },
  // { label: 'Careers', href: '#careers' },
  { label: "Clients", href: "#clients" },
  // { label: "ERP Login", href: "https://hive.dominaretech.com/" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy: highlight the section currently in the middle of the viewport
  useEffect(() => {
    const ids = [...NAV_LINKS.map((l) => l.href.slice(1)), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("http")) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    scrollToId(href);
  };

  const highlight = hovered ?? active;

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className="fixed top-0 inset-x-0 z-50 flex justify-center px-4"
      >
        <div
          className={`w-full flex items-center justify-between transition-all duration-700 ${
            scrolled
              ? "max-w-6xl mt-3 h-16 pl-5 pr-2 rounded-full border border-white/10 bg-[#0a0c11]/70 backdrop-blur-2xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)]"
              : "max-w-7xl mt-0 h-24 px-2 lg:px-4 border border-transparent"
          }`}
          style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#home");
            }}
            className="flex items-center flex-shrink-0"
          >
            <Image
              src={logo}
              alt="Dominare Tech Pvt Ltd"
              priority
              className={`w-auto transition-all duration-700 ${scrolled ? "h-9" : "h-12 lg:h-14"}`}
            />
          </a>

          {/* Desktop nav with sliding highlight */}
          <div
            className="hidden lg:flex items-center gap-1"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_LINKS.map((link) => {
              const isOn = highlight === link.href;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => setHovered(link.href)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`relative px-4 py-2 text-[0.9rem] font-medium rounded-full transition-colors duration-300 ${
                    isOn ? "text-white" : "text-silver-400 hover:text-white"
                  }`}
                >
                  {isOn && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.07] border border-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openDemo()}
              className="hidden sm:inline-flex btn-silver !py-2.5 !px-5 !text-sm"
            >
              Request a demo
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-11 h-11 flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span
                className={`absolute h-px w-5 bg-white transition-all duration-500 ${mobileOpen ? "rotate-45" : "-translate-y-1"}`}
              />
              <span
                className={`absolute h-px w-5 bg-white transition-all duration-500 ${mobileOpen ? "-rotate-45" : "translate-y-1"}`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:hidden fixed inset-0 z-40 bg-[#06070a] flex flex-col justify-center px-8"
          >
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(ellipse 80% 50% at 80% 0%, rgba(70,85,214,0.18), transparent 60%)",
              }}
            />
            <nav className="relative flex flex-col gap-1">
              {[{ label: "Home", href: "#home" }, ...NAV_LINKS, { label: "Contact", href: "#contact" }].map(
                (link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="group flex items-baseline gap-4 py-2"
                  >
                    <span className="text-xs text-silver-600 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display italic text-4xl text-silver-200 group-hover:text-white transition-colors">
                      {link.label}
                    </span>
                  </motion.a>
                ),
              )}
            </nav>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6, ease: EASE }}
              onClick={() => {
                setMobileOpen(false);
                openDemo();
              }}
              className="relative mt-10 btn-silver self-start"
            >
              Request a demo
              <ArrowUpRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
