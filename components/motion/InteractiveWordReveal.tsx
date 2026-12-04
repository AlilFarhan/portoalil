"use client";

import React, { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Sparkles } from "lucide-react";

interface InteractiveWordRevealProps {
  /** Single string or array of strings (clicking cycles through if array is passed) */
  text: string | string[];
  /** External trigger key to replay word-by-word animation (e.g. About topic tabs) */
  triggerKey?: string | number;
  /** Allow clicking directly on the text block to replay / cycle the animation */
  clickable?: boolean;
  /** Optional hint badge label shown when clickable */
  hintLabel?: string;
  className?: string;
  wordClassName?: string;
  highlightWords?: string[];
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.04,
    },
  },
};

const wordVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.62,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function InteractiveWordReveal({
  text,
  triggerKey,
  clickable = false,
  hintLabel,
  className = "",
  wordClassName = "",
  highlightWords = [],
}: InteractiveWordRevealProps) {
  const [internalReplayCount, setInternalReplayCount] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const texts = Array.isArray(text) ? text : [text];
  const currentText = texts[activeIndex % texts.length] ?? "";
  const words = currentText.trim().split(/\s+/);

  const handleInteract = () => {
    if (!clickable) return;
    if (texts.length > 1) {
      setActiveIndex((prev) => (prev + 1) % texts.length);
    }
    setInternalReplayCount((prev) => prev + 1);
  };

  const compositeKey = `${triggerKey ?? "default"}-${activeIndex}-${internalReplayCount}`;

  const normalizedHighlights = highlightWords.map((w) =>
    w.toLowerCase().replace(/[.,:;!?]/g, "")
  );

  return (
    <div
      onClick={clickable ? handleInteract : undefined}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleInteract();
              }
            }
          : undefined
      }
      className={[
        clickable
          ? "group relative cursor-pointer select-none rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:p-5 transition-colors duration-300 hover:border-emerald-400/35 hover:bg-white/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/50"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <motion.p
        key={compositeKey}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="leading-relaxed"
      >
        {words.map((word, idx) => {
          const clean = word.toLowerCase().replace(/[.,:;!?()]/g, "");
          const isHighlighted = normalizedHighlights.includes(clean);

          return (
            <motion.span
              key={`${compositeKey}-${idx}-${word}`}
              variants={wordVariants}
              className={[
                "inline-block mr-[0.28em] will-change-[transform,opacity,filter]",
                isHighlighted
                  ? "font-semibold bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent"
                  : "",
                wordClassName,
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {word}
            </motion.span>
          );
        })}
      </motion.p>

      {clickable && (
        <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-2.5 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400/90 group-hover:text-emerald-300 transition-colors">
            <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            <span>
              {hintLabel ??
                (texts.length > 1
                  ? "Klik teks untuk ganti narasi & ulang animasi kata"
                  : "Klik teks untuk mengulang animasi per-kata")}
            </span>
          </span>

          {texts.length > 1 && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
              {texts.map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    dotIdx === activeIndex % texts.length
                      ? "w-4 bg-emerald-400"
                      : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
