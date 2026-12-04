"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquareText, Terminal } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import InteractiveWordReveal from "@/components/motion/InteractiveWordReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import EditorialOrbitalArtboard from "@/components/motion/EditorialOrbitalArtboard";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface HeroSectionProps {
  isReady?: boolean;
}

export default function HeroSection({ isReady = true }: HeroSectionProps) {
  const { scrollTo } = useSmoothScroll();

  const handleScrollTo = (
    e: React.MouseEvent<HTMLElement>,
    target: string
  ) => {
    e.preventDefault();
    scrollTo(target, -96);
  };

  return (
    <section
      id="hero"
      className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-4 pb-20 pt-28 sm:px-6 lg:pt-32"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Badge, Headline, Interactive Word-by-Word Reveal & Magnetic CTAs */}
        <div className="lg:col-span-6">
          {/* Eyebrow Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{
              duration: 0.65,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md"
          >
            <Terminal className="h-3.5 w-3.5 text-emerald-400" />
            <span>{PORTFOLIO_DATA.hero.badge}</span>
          </motion.div>

          {/* Staggered Line-by-Line Masked Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {PORTFOLIO_DATA.hero.headlineLines.map((line, index) => {
              const isAccentLine = index === 1;
              return (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ opacity: 0, y: "100%", filter: "blur(6px)" }}
                    animate={
                      isReady
                        ? { opacity: 1, y: "0%", filter: "blur(0px)" }
                        : { opacity: 0, y: "100%", filter: "blur(6px)" }
                    }
                    transition={{
                      duration: 0.82,
                      delay: 0.14 + index * 0.11,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      isAccentLine
                        ? "block bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent"
                        : "block"
                    }
                  >
                    {line}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          {/* Interactive Word-by-Word Reveal on Click */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: 0.78,
              delay: 0.46,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 max-w-xl"
          >
            <InteractiveWordReveal
              text={PORTFOLIO_DATA.hero.interactivePrompts}
              triggerKey={isReady ? "ready" : "loading"}
              clickable={true}
              className="text-sm text-zinc-300 sm:text-base"
              highlightWords={[
                "end-to-end:",
                "Next.js",
                "Supabase",
                "n8n",
                "AI",
                "24/7,",
                "Banda",
                "Aceh",
              ]}
            />
          </motion.div>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: 0.78,
              delay: 0.58,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href={PORTFOLIO_DATA.hero.primaryCta.href}
              onClick={(e) =>
                handleScrollTo(e, PORTFOLIO_DATA.hero.primaryCta.href)
              }
              strength={0.3}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-[#04110E] shadow-[0_0_36px_-6px_rgba(16,185,129,0.6)] transition-all duration-300 hover:shadow-[0_0_46px_-4px_rgba(6,182,212,0.7)]"
            >
              <span>{PORTFOLIO_DATA.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              href={PORTFOLIO_DATA.hero.secondaryCta.href}
              onClick={(e) =>
                handleScrollTo(e, PORTFOLIO_DATA.hero.secondaryCta.href)
              }
              strength={0.24}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-300 hover:border-emerald-400/40 hover:bg-white/[0.08]"
            >
              <MessageSquareText className="h-4 w-4 text-cyan-400" />
              <span>{PORTFOLIO_DATA.hero.secondaryCta.label}</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Editorial Orbital Artboard + Emerald Planet + Profile Photo */}
        <div className="lg:col-span-6">
          <EditorialOrbitalArtboard isReady={isReady} />
        </div>
      </div>
    </section>
  );
}
