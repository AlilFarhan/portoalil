"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import MagneticButton from "@/components/motion/MagneticButton";

export default function Navbar({ isReady = true }: { isReady?: boolean }) {
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();
  const [activeHash, setActiveHash] = useState("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scroll-linked dynamic shrink & glass intensification
  const navScale = useTransform(scrollY, [0, 220], [1, 0.975]);
  const navY = useTransform(scrollY, [0, 220], [0, -2]);
  const navBgOpacity = useTransform(scrollY, [0, 220], [0.58, 0.88]);
  const borderOpacity = useTransform(scrollY, [0, 220], [0.1, 0.22]);

  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navigation.map((n) =>
      n.href.replace("#", "")
    );

    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 220;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    e.preventDefault();
    setActiveHash(href);
    setMobileOpen(false);
    scrollTo(href, href === "#hero" ? 0 : -96);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={isReady ? { y: 0, opacity: 1 } : { y: -28, opacity: 0 }}
        transition={{ duration: 0.78, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        style={{
          scale: navScale,
          y: navY,
        }}
        aria-label="Navigasi Utama"
        className="pointer-events-auto relative flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border border-white/10 bg-[#080A10]/75 px-4 py-2.5 shadow-[0_16px_50px_-15px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:px-5"
      >
        {/* Dynamic Scroll-Linked Subtle Border & Backdrop Enhancer */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: navBgOpacity }}
          className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#06080D]"
        />
        <motion.div
          aria-hidden="true"
          style={{ opacity: borderOpacity }}
          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-emerald-400/40"
        />

        {/* Brand + Pulsing Available Status */}
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group flex min-w-0 items-center gap-2.5 text-xs font-bold tracking-[0.06em] text-white transition-colors hover:text-emerald-300 sm:text-sm"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400/25 to-cyan-400/20 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
              <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-xs font-extrabold tracking-normal text-transparent">
                C
              </span>
            </span>
            <span className="max-w-[145px] truncate sm:max-w-[210px] lg:max-w-none">
              {PORTFOLIO_DATA.personal.name}
            </span>
          </a>

          <div className="hidden shrink-0 items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 xl:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PORTFOLIO_DATA.personal.availability}</span>
          </div>
        </div>

        {/* Desktop Smooth-Scroll Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {PORTFOLIO_DATA.navigation.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.08]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <MagneticButton
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            strength={0.25}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-[#04100D] shadow-[0_0_24px_-4px_rgba(16,185,129,0.55)] transition-all duration-300 hover:brightness-110"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.1] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Mobile Floating Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-[calc(100%+10px)] rounded-3xl border border-white/10 bg-[#0A0D14]/95 p-4 shadow-2xl backdrop-blur-2xl md:hidden"
            >
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs text-zinc-400">Status Saat Ini</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {PORTFOLIO_DATA.personal.availability}
                </span>
              </div>
              <ul className="flex flex-col gap-1">
                {PORTFOLIO_DATA.navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        activeHash === item.href
                          ? "bg-white/[0.08] text-emerald-300"
                          : "text-zinc-300 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
