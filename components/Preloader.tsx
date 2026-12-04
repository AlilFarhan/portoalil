"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

interface PreloaderProps {
  onRevealStart?: () => void;
}

export default function Preloader({ onRevealStart }: PreloaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const finishedRef = useRef(false);
  const { stop, start } = useSmoothScroll();

  const triggerExit = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setProgress(100);
    setIsVisible(false);
    start();
    onRevealStart?.();
  }, [onRevealStart, start]);

  useEffect(() => {
    stop();

    const activeDuration = 1950; // ~1.95s smooth count + ~0.25s settle = ~2.2s total
    const startTime = performance.now();
    let rafId = 0;
    let holdTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / activeDuration, 1);
      // Smooth cubic ease-in-out progression so numbers accelerate & land organically
      const eased =
        raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;

      const currentPct = Math.round(eased * 100);
      setProgress(currentPct);

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        holdTimer = setTimeout(() => {
          triggerExit();
        }, 250);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      start();
    };
  }, [stop, start, triggerExit]);

  const statuses = PORTFOLIO_DATA.preloader.statuses;
  const currentStatus =
    progress < 45
      ? statuses[0]
      : progress < 90
      ? statuses[1]
      : statuses[2];

  const formattedPct =
    progress < 100 ? String(progress).padStart(2, "0") : "100";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="cosmic-preloader"
          role="status"
          aria-live="polite"
          onClick={triggerExit}
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: {
              duration: 0.88,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-50 flex cursor-pointer select-none flex-col items-center justify-between overflow-hidden bg-[#050507] px-6 py-8 text-zinc-100"
        >
          {/* Subtle Cosmic Grid & Radial Emerald Aura */}
          <div
            aria-hidden="true"
            className="art-grid pointer-events-none absolute inset-0 opacity-45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[110px]"
          />

          {/* Top Editorial Telemetry Bar */}
          <div className="relative z-10 flex w-full max-w-5xl items-center justify-between font-mono text-[10px] tracking-[0.24em] text-zinc-500 sm:text-[11px]">
            <span className="flex items-center gap-2 text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10B981]" />
              {PORTFOLIO_DATA.personal.shortBrand}
            </span>
            <span>ORBITAL SYSTEM // v2.6</span>
          </div>

          {/* Center Mini Orbital Rings + Emerald Luminous Core + Counter */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">
              {/* Outer Thin Orbit Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-white/10"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_#06B6D4]" />
              </motion.div>

              {/* Middle Dashed Orbit Ring (Counter-Rotating) */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-dashed border-emerald-400/35"
              >
                <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_12px_#10B981]" />
              </motion.div>

              {/* Inner Tilted Elliptical Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border border-emerald-300/25"
              />

              {/* Breathing Emerald Core */}
              <motion.div
                animate={{
                  scale: [0.94, 1.08, 0.94],
                  opacity: [0.85, 1, 0.85],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="emerald-planet relative h-12 w-12 rounded-full"
              >
                <span className="absolute inset-0 rounded-full bg-emerald-400/25 blur-md" />
              </motion.div>
            </div>

            {/* Monospace Percentage Counter (00% -> 100%) */}
            <div className="mt-6 flex items-baseline gap-1 font-mono">
              <span className="bg-gradient-to-b from-white via-zinc-100 to-emerald-300 bg-clip-text text-4xl font-extrabold tracking-tighter text-transparent tabular-nums sm:text-5xl">
                {formattedPct}
              </span>
              <span className="text-lg font-bold text-emerald-400">%</span>
            </div>

            {/* Dynamic Status Text */}
            <div className="mt-3 h-5 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentStatus}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono text-[11px] font-medium tracking-[0.22em] text-emerald-300/90 sm:text-xs"
                >
                  {currentStatus}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Sleek Progress Hairline */}
            <div className="mt-5 h-[2px] w-56 overflow-hidden rounded-full bg-white/10 sm:w-64">
              <div
                style={{ width: `${progress}%` }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_14px_#10B981] transition-[width] duration-75 ease-out"
              />
            </div>
          </div>

          {/* Bottom Skip Hint */}
          <div className="relative z-10 flex w-full max-w-5xl items-center justify-between font-mono text-[10px] tracking-[0.2em] text-zinc-500">
            <span>BANDA ACEH, ID</span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-zinc-400 transition-colors hover:border-emerald-400/35 hover:text-emerald-300">
              CLICK ANYWHERE TO SKIP
            </span>
          </div>

          {/*Glowing Bottom Curtain Rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
