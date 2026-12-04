"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  Compass,
  Globe2,
  Layers,
  RotateCcw,
  Sparkles,
  Workflow,
} from "lucide-react";
import { AboutTopic, PORTFOLIO_DATA } from "@/data/portfolio";
import SpotlightCard from "@/components/motion/SpotlightCard";
import InteractiveWordReveal from "@/components/motion/InteractiveWordReveal";

const TOPIC_ICONS: Record<AboutTopic["id"], React.ReactNode> = {
  "latar-belakang": <Compass className="h-4 w-4" />,
  "keahlian-teknis": <Code2 className="h-4 w-4" />,
  "visi-kreatif": <Sparkles className="h-4 w-4" />,
};

export default function AboutBentoSection() {
  const [selectedId, setSelectedId] =
    useState<AboutTopic["id"]>("latar-belakang");
  const [revealTrigger, setRevealTrigger] = useState(0);

  const activeTopic =
    PORTFOLIO_DATA.aboutTopics.find((t) => t.id === selectedId) ??
    PORTFOLIO_DATA.aboutTopics[0];

  const handleSelectTopic = (id: AboutTopic["id"]) => {
    setSelectedId(id);
    setRevealTrigger((prev) => prev + 1);
  };

  // Duplicate stack array for seamless infinite marquee loop
  const marqueeItems = [
    ...PORTFOLIO_DATA.techStack,
    ...PORTFOLIO_DATA.techStack,
  ];

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Tentang & Ekosistem Kerja
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Perpaduan Rekayasa Kode,{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Otomasi AI & Cerita Visual
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Pilih salah satu topik di bawah untuk membaca perspektif saya dengan
          transisi kemunculan kata demi kata yang interaktif.
        </p>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Main Interactive About Topic Card (8 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8"
        >
          <SpotlightCard className="h-full p-6 sm:p-8">
            {/* 3 Interactive Topic Trigger Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div
                role="tablist"
                aria-label="Topik Tentang Saya"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-black/40 p-1.5"
              >
                {PORTFOLIO_DATA.aboutTopics.map((topic) => {
                  const isActive = topic.id === selectedId;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTopic(topic.id)}
                      className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-300 sm:text-sm ${
                        isActive
                          ? "text-[#04110E]"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeAboutTopicPill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        {TOPIC_ICONS[topic.id]}
                        <span>{topic.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setRevealTrigger((prev) => prev + 1)}
                title="Ulangi animasi teks"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-emerald-400/30 hover:text-emerald-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Ulangi Animasi</span>
              </button>
            </div>

            {/* Topic Content with Interactive Word-by-Word Reveal */}
            <div className="mt-6">
              <motion.p
                key={`eyebrow-${activeTopic.id}-${revealTrigger}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-400"
              >
                {activeTopic.eyebrow}
              </motion.p>

              <motion.h3
                key={`headline-${activeTopic.id}-${revealTrigger}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-2 text-xl font-bold text-white sm:text-2xl"
              >
                {activeTopic.headline}
              </motion.h3>

              <div className="mt-4 min-h-[120px] text-sm text-zinc-300 sm:text-base">
                <InteractiveWordReveal
                  text={activeTopic.paragraph}
                  triggerKey={`${activeTopic.id}-${revealTrigger}`}
                  highlightWords={[
                    "Chalil,",
                    "Banda",
                    "Aceh",
                    "Next.js,",
                    "Node.js,",
                    "TypeScript,",
                    "Supabase",
                    "n8n,",
                    "Google",
                    "AI",
                    "Telegram",
                    "3D",
                    "Clay",
                    "9:16,",
                  ]}
                />
              </div>

              {/* Topic Mini Stats */}
              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                {activeTopic.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-white sm:text-base">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Side Bento Column: Core Capabilities & Base (4 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col gap-5 lg:col-span-4"
        >
          {/* Three Pillars Bento Card */}
          <SpotlightCard className="flex-1 p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                3 Pilar Eksekusi
              </span>
              <Layers className="h-4 w-4 text-zinc-500" />
            </div>

            <div className="mt-5 space-y-3.5">
              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Full-Stack Web App
                  </h4>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Arsitektur Next.js & Supabase yang cepat, aman, dan skalabel.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    AI Automation Builder
                  </h4>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Pipeline n8n, Gemini AI & Telegram Bot yang menghemat jam kerja.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300">
                  <Workflow className="h-4 w-4" />
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Creative Content Lab
                  </h4>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    AI Video 9:16, 3D Clay storytelling & arahan visual brand.
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Banda Aceh Base Card */}
          <SpotlightCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-zinc-400">
                  Berbasis di
                </p>
                <p className="mt-0.5 text-lg font-bold text-white">
                  {PORTFOLIO_DATA.personal.fullLocation}
                </p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                <Globe2 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400">
              Siap bekerja secara remote lintas zona waktu dengan komunikasi
              transparan dan standar produksi kelas industri.
            </p>
          </SpotlightCard>
        </motion.div>

        {/* Full-Width Tech Stack Marquee Bento Card (12 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.7,
            delay: 0.16,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:col-span-12"
        >
          <SpotlightCard className="py-6">
            <div className="mb-4 flex items-center justify-between px-6 sm:px-8">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#06B6D4]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  Tech Stack & Creative Arsenal
                </span>
              </div>
              <span className="text-[11px] text-zinc-500">
                Arahkan kursor untuk menjeda
              </span>
            </div>

            {/* Smooth Infinite Marquee with Pause-on-Hover */}
            <div className="group/marquee relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="flex w-max animate-marquee gap-3.5 py-1 pr-3.5 group-hover/marquee:[animation-play-state:paused]">
                {marqueeItems.map((tech, idx) => (
                  <div
                    key={`${tech.name}-${idx}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-emerald-400/40 hover:bg-white/[0.06]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: tech.accent,
                        boxShadow: `0 0 12px ${tech.accent}`,
                      }}
                    />
                    <div>
                      <p className="text-sm font-bold text-white">
                        {tech.name}
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        {tech.category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
