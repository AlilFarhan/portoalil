"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Clapperboard, Film, Pause, Play, Sparkles, Volume2 } from "lucide-react";
import { CreativeShowcaseItem, PORTFOLIO_DATA } from "@/data/portfolio";

function VerticalSceneArtwork({
  item,
  isPlaying,
}: {
  item: CreativeShowcaseItem;
  isPlaying: boolean;
}) {
  if (item.id === "sabang-titik-nol") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#0A2536] via-[#0D3842] to-[#08151B]">
        {/* Warm Ghibli Clay Sun / Moon Glow */}
        <motion.div
          animate={
            isPlaying
              ? { scale: [1, 1.12, 1], y: [0, -8, 0] }
              : { scale: [1, 1.05, 1] }
          }
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-8 top-14 h-24 w-24 rounded-full bg-gradient-to-br from-amber-200 via-emerald-200/80 to-teal-300/40 blur-[2px] shadow-[0_0_60px_rgba(52,211,153,0.55)]"
        />

        {/* Soft Volumetric Clouds */}
        <div className="absolute left-5 top-24 h-8 w-28 rounded-full bg-white/15 blur-sm" />
        <div className="absolute right-6 top-36 h-7 w-24 rounded-full bg-emerald-200/15 blur-sm" />

        {/* Stylized Clay Island & Kilometer Zero Monument Silhouette */}
        <div className="absolute inset-x-0 bottom-28 flex flex-col items-center">
          {/* Monument / Lighthouse Pillar */}
          <div className="relative flex flex-col items-center">
            <span className="h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_18px_#34D399]" />
            <div className="h-14 w-5 rounded-t-xl bg-gradient-to-b from-emerald-100/90 to-teal-700/90 shadow-inner" />
            <div className="h-3 w-12 rounded-full bg-teal-300/60" />
          </div>
          {/* Lush Clay Hill */}
          <div className="-mt-1 h-28 w-[130%] rounded-t-[100%] bg-gradient-to-b from-emerald-500/75 via-teal-800/90 to-[#061116] shadow-[inset_0_8px_20px_rgba(167,243,208,0.35)]" />
        </div>

        {/* Shimmering Sabang Sea Waves */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#05080D] via-[#071A24]/95 to-cyan-900/40" />
      </div>
    );
  }

  if (item.id === "commercial-brand-ad") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#07131D] via-[#090D16] to-[#051817]">
        {/* Studio Rim Lighting */}
        <div className="absolute -left-10 top-12 h-56 w-56 rounded-full bg-cyan-500/25 blur-3xl" />
        <div className="absolute -right-10 bottom-24 h-56 w-56 rounded-full bg-emerald-500/25 blur-3xl" />

        {/* 3D Floating Hero Product Pedestal */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pb-14">
          <motion.div
            animate={
              isPlaying
                ? { rotate: [0, 6, -6, 0], y: [0, -10, 0] }
                : { y: [0, -5, 0] }
            }
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative flex h-36 w-24 flex-col items-center justify-between rounded-3xl border border-cyan-300/40 bg-gradient-to-b from-cyan-400/30 via-white/10 to-emerald-400/25 p-3 shadow-[0_24px_50px_rgba(6,182,212,0.35)] backdrop-blur-md"
          >
            <div className="h-2 w-10 rounded-full bg-white/50" />
            <Sparkles className="h-8 w-8 text-cyan-200" />
            <div className="w-full rounded-xl bg-black/40 py-1 text-center font-mono text-[9px] tracking-widest text-emerald-300">
              HERO SHOT
            </div>
          </motion.div>

          {/* Studio Pedestal Ring */}
          <div className="mt-5 h-5 w-36 rounded-[100%] border border-cyan-400/35 bg-cyan-400/10 shadow-[0_0_30px_rgba(6,182,212,0.35)]" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#0D1F22] via-[#0A131C] to-[#06090F]">
      {/* Playful Bokeh Orbs */}
      <div className="absolute left-8 top-16 h-20 w-20 rounded-full bg-emerald-400/25 blur-xl" />
      <div className="absolute right-6 top-28 h-24 w-24 rounded-full bg-cyan-400/25 blur-xl" />

      {/* Stylized Cute 3D Chibi Character Head & Headphones */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-14">
        <motion.div
          animate={
            isPlaying
              ? { y: [0, -9, 0], rotate: [-2, 2, -2] }
              : { y: [0, -4, 0] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex flex-col items-center"
        >
          {/* Headphone Arch */}
          <div className="relative flex items-center justify-center">
            <div className="absolute -inset-x-3 -top-3 h-16 rounded-t-full border-4 border-cyan-300/70" />
            {/* Left/Right Earcups */}
            <div className="absolute -left-4 top-7 h-8 w-3.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#10B981]" />
            <div className="absolute -right-4 top-7 h-8 w-3.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#10B981]" />

            {/* Chibi Rounded Face */}
            <div className="relative flex h-24 w-28 flex-col items-center justify-center rounded-[2.2rem] border border-white/25 bg-gradient-to-b from-teal-100/90 to-emerald-200/80 shadow-[inset_0_-8px_16px_rgba(16,185,129,0.35)]">
              {/* Expressive Eyes */}
              <div className="flex items-center gap-6">
                <span className="relative h-4 w-3.5 rounded-full bg-[#09151A]">
                  <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <span className="relative h-4 w-3.5 rounded-full bg-[#09151A]">
                  <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-white" />
                </span>
              </div>
              {/* Cute Smile */}
              <div className="mt-2 h-2 w-4 rounded-b-full border-b-2 border-[#09151A]" />
            </div>
          </div>

          {/* Chibi Hoodie Torso */}
          <div className="-mt-1 h-14 w-20 rounded-t-3xl rounded-b-xl bg-gradient-to-b from-emerald-400/85 to-cyan-600/85 shadow-lg" />
        </motion.div>
      </div>
    </div>
  );
}

export default function CreativeLabSection() {
  const [playingId, setPlayingId] = useState<string | null>(
    "sabang-titik-nol"
  );

  const togglePlay = (id: string) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="creative-lab"
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
      >
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-emerald-400">
            <Film className="h-3.5 w-3.5" />
            Creative & Visual Lab
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Eksplorasi{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              AI Video & Storyboard 9:16
            </span>
          </h2>
        </div>

        <p className="max-w-md text-sm text-zinc-400">
          Format vertikal sinematik untuk Reels, Shorts, dan TikTok—menggabungkan
          prompt directing presisi, karakter konsisten, serta ritme audio-visual.
        </p>
      </motion.div>

      {/* 3 Vertical 9:16 Cards */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.creativeLab.map((item, idx) => {
          const isPlaying = playingId === item.id;

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.72,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -8,
                transition: { type: "spring", stiffness: 320, damping: 24 },
              }}
              onClick={() => togglePlay(item.id)}
              className="group relative mx-auto w-full max-w-[360px] cursor-pointer"
            >
              {/* Outer Frame with Subtle Glow */}
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#090C12] shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] transition-colors duration-500 group-hover:border-emerald-400/40">
                {/* Slow Zoom Scene Layer on Hover */}
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                  <VerticalSceneArtwork item={item} isPlaying={isPlaying} />
                </div>

                {/* Top Overlay Badges */}
                <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                    <Clapperboard className="h-3 w-3 text-emerald-400" />
                    <span>{item.styleBadge}</span>
                  </span>

                  <span className="rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-md">
                    {item.duration}
                  </span>
                </div>

                {/* Center Floating Interactive Play/Waveform Trigger */}
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                  <motion.button
                    type="button"
                    aria-label={
                      isPlaying ? `Jeda ${item.title}` : `Putar ${item.title}`
                    }
                    whileTap={{ scale: 0.92 }}
                    className={`flex h-14 w-14 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300 ${
                      isPlaying
                        ? "border-emerald-300/60 bg-emerald-400/25 text-white shadow-[0_0_35px_rgba(16,185,129,0.55)]"
                        : "border-white/20 bg-black/45 text-white opacity-90 group-hover:scale-110 group-hover:border-emerald-400/50 group-hover:bg-emerald-500/25"
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    )}
                  </motion.button>
                </div>

                {/* Bottom Cinematic Gradient & Storyboard Info */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#050609] via-[#050609]/92 to-transparent p-5 pt-20">
                  {/* Interactive Animated Waveform Row */}
                  <div className="mb-3 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-[11px] font-medium text-zinc-200">
                        {isPlaying ? "Preview Reel Aktif" : "Klik untuk Preview"}
                      </span>
                    </div>

                    {/* Equalizer Waveform Bars */}
                    <div className="flex h-4 items-end gap-[3px]">
                      {[0.45, 0.9, 0.6, 1, 0.5, 0.85, 0.4, 0.75].map(
                        (peak, barIdx) => (
                          <motion.span
                            key={barIdx}
                            animate={
                              isPlaying
                                ? {
                                    scaleY: [0.3, peak, 0.35, peak * 0.8, 0.3],
                                  }
                                : { scaleY: 0.35 }
                            }
                            transition={
                              isPlaying
                                ? {
                                    duration: 0.9 + (barIdx % 3) * 0.2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: barIdx * 0.07,
                                  }
                                : { duration: 0.3 }
                            }
                            style={{ transformOrigin: "bottom" }}
                            className="h-full w-[3px] rounded-full bg-gradient-to-t from-emerald-400 to-cyan-300"
                          />
                        )
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-300">
                    {item.tag}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  {/* Creative Tools Pills */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-zinc-300"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
