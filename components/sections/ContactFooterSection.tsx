"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import SpotlightCard from "@/components/motion/SpotlightCard";
import MagneticButton from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export default function ContactFooterSection() {
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = PORTFOLIO_DATA.personal.socials.email;
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-20 sm:px-6"
    >
      {/* Collaboration Card */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <SpotlightCard
          spotlightColor="rgba(6, 182, 212, 0.14)"
          className="relative overflow-hidden p-8 sm:p-12 lg:p-14"
        >
          {/* Ambient Corner Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{PORTFOLIO_DATA.personal.availabilityDetail}</span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Siap Membangun{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  Produk Digital & Otomasi
                </span>{" "}
                Berikutnya?
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Baik itu pengembangan aplikasi web kustom, sistem agen AI &
                workflow n8n otomatis, maupun produksi konten kreatif 9:16—mari
                diskusikan ide Anda langsung bersama saya.
              </p>

              {/* Primary WhatsApp CTA + Copy Email */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={PORTFOLIO_DATA.personal.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  strength={0.28}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-[#04110E] shadow-[0_0_36px_-4px_rgba(16,185,129,0.6)] transition-all duration-300 hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat via WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={handleCopyEmail}
                  strength={0.22}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-emerald-400/40 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-300">Email Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-cyan-400" />
                      <span>{PORTFOLIO_DATA.personal.email}</span>
                    </>
                  )}
                </MagneticButton>
              </div>
            </div>

            {/* Right Social Channels Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
              {[
                {
                  label: "WhatsApp",
                  handle: PORTFOLIO_DATA.personal.whatsappDisplay,
                  href: PORTFOLIO_DATA.personal.socials.whatsapp,
                  icon: <MessageCircle className="h-5 w-5 text-emerald-400" />,
                },
                {
                  label: "GitHub",
                  handle: `@${PORTFOLIO_DATA.personal.socials.github.replace(/^https?:\/\/(www\.)?github\.com\//, "").replace(/\/$/, "")}`,
                  href: PORTFOLIO_DATA.personal.socials.github,
                  icon: <Github className="h-5 w-5 text-zinc-200" />,
                },
                {
                  label: "Instagram",
                  handle: `@${PORTFOLIO_DATA.personal.socials.instagram.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/$/, "")}`,
                  href: PORTFOLIO_DATA.personal.socials.instagram,
                  icon: <Instagram className="h-5 w-5 text-cyan-400" />,
                },
                {
                  label: "Email Langsung",
                  handle: PORTFOLIO_DATA.personal.email,
                  href: PORTFOLIO_DATA.personal.socials.email,
                  icon: <Mail className="h-5 w-5 text-teal-300" />,
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={
                    social.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/35 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/40">
                      {social.icon}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300" />
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-medium text-zinc-400">
                      {social.label}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-bold text-white">
                      {social.handle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Minimalist Footer Bar */}
      <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="font-bold tracking-[0.16em] text-zinc-300">
            {PORTFOLIO_DATA.personal.name}
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1 text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-emerald-400" />
            {PORTFOLIO_DATA.personal.fullLocation}
          </span>
        </div>

        <p suppressHydrationWarning className="text-center">
          © {new Date().getFullYear()} {PORTFOLIO_DATA.personal.fullName}. Dirancang
          dengan Next.js, Framer Motion & Lenis.
        </p>

        <button
          type="button"
          onClick={() => scrollTo("#hero", 0)}
          className="font-medium text-zinc-400 transition-colors hover:text-emerald-300"
        >
          Kembali ke Atas ↑
        </button>
      </div>
    </footer>
  );
}
