"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

// Precompute exact percentage coordinates on the orbit circumference
function getOrbitCoordinates(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  const x = 50 + 50 * Math.cos(rad);
  const y = 50 - 50 * Math.sin(rad);
  return {
    left: `${x.toFixed(3)}%`,
    top: `${y.toFixed(3)}%`,
  };
}

export default function EditorialOrbitalArtboard({
  isReady = true,
}: {
  isReady?: boolean;
}) {
  const artboardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  // Handle cached profile photo load without hydration mismatch
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setPhotoLoaded(true);
      } else {
        setPhotoError(true);
      }
    }
  }, []);

  // Scroll-linked parallax (--parallax-y) synced to Hero scroll
  const { scrollY } = useScroll();
  const rawParallaxY = useTransform(scrollY, [0, 700], [0, -44]);
  const smoothParallaxY = useSpring(rawParallaxY, {
    stiffness: 120,
    damping: 26,
    mass: 0.5,
  });

  useEffect(() => {
    const unsubscribe = smoothParallaxY.on("change", (val) => {
      artboardRef.current?.style.setProperty("--parallax-y", `${val.toFixed(2)}px`);
    });
    return () => unsubscribe();
  }, [smoothParallaxY]);

  // Cursor 3D Tilt & Cosmic Glare
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const tiltSpring = { stiffness: 150, damping: 24, mass: 0.65 };
  const smoothX = useSpring(mouseX, tiltSpring);
  const smoothY = useSpring(mouseY, tiltSpring);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["8.5deg", "-8.5deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-8.5deg", "8.5deg"]);

  const coreShiftX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const coreShiftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const glareX = useTransform(smoothX, [-0.5, 0.5], ["15%", "85%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["15%", "85%"]);
  const cosmicGlare = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(16, 185, 129, 0.14), rgba(6, 182, 212, 0.08) 42%, transparent 76%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = artboardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const { cornerLabels, thoughtCards } = PORTFOLIO_DATA.hero.orbitalArtboard;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 26 }}
      animate={
        isReady
          ? { opacity: 1, scale: 1, y: 0 }
          : { opacity: 0, scale: 0.94, y: 26 }
      }
      transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: "1300px" }}
      className="relative mx-auto w-full max-w-[540px]"
    >
      {/* Ambient Cosmic Breathing Halo Behind Artboard */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [0.96, 1.05, 0.96],
          opacity: [0.35, 0.62, 0.35],
        }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-5 -z-10 rounded-[2.25rem] bg-gradient-to-tr from-emerald-500/25 via-teal-500/10 to-cyan-500/25 blur-3xl"
      />

      {/* Main Editorial Orbital Artboard */}
      <motion.div
        ref={artboardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group/artboard relative flex min-h-[450px] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#06080E]/90 p-5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.92)] backdrop-blur-2xl sm:min-h-[540px] sm:p-7"
      >
        {/* Architectural Art Grid + Cursor Glare */}
        <div
          aria-hidden="true"
          className="art-grid pointer-events-none absolute inset-0 opacity-90"
        />
        <motion.div
          aria-hidden="true"
          style={{ background: cosmicGlare }}
          className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-500 group-hover/artboard:opacity-100"
        />

        {/* Subtle Top & Bottom Specular Hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
        />

        {/* Editorial Magazine Corner Labels */}
        <div className="pointer-events-none absolute left-4 top-4 z-30 flex items-center gap-2 sm:left-6 sm:top-5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
          <span className="font-mono text-[9px] font-semibold tracking-[0.22em] text-zinc-300 sm:text-[10px]">
            {cornerLabels.topLeft}
          </span>
        </div>

        <div className="pointer-events-none absolute right-4 top-4 z-30 flex items-center gap-1.5 sm:right-6 sm:top-5">
          <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.2em] text-emerald-300 sm:text-[10px]">
            {cornerLabels.topRight}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-4 left-4 z-30 sm:bottom-5 sm:left-6">
          <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-400 sm:text-[10px]">
            {cornerLabels.bottomLeft}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-4 right-4 z-30 sm:bottom-5 sm:right-6">
          <span className="font-mono text-[9px] tracking-[0.2em] text-zinc-500 sm:text-[10px]">
            {cornerLabels.bottomRight}
          </span>
        </div>

        {/* Parallax-Linked Orbital Stage (Driven by --parallax-y) */}
        <div
          style={{
            transform: "translate3d(0, var(--parallax-y, 0px), 18px)",
            transformStyle: "preserve-3d",
          }}
          className="orbit-wheel relative flex h-[340px] w-[340px] items-center justify-center sm:h-[440px] sm:w-[440px]"
        >
          {/* ORBIT TRACK 3 (Outer Cosmic Ring — Counter-Rotating Slowly) */}
          <div
            aria-hidden="true"
            className="animate-orbit-slow-reverse pointer-events-none absolute h-[296px] w-[296px] rounded-full border border-white/[0.07] sm:h-[396px] sm:w-[396px]"
          >
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/80 shadow-[0_0_10px_#06B6D4]" />
            <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-emerald-400/60" />
          </div>

          {/* ORBIT TRACK 1 (Inner Dashed Ring) */}
          <div
            aria-hidden="true"
            className="animate-orbit-inner pointer-events-none absolute h-[166px] w-[166px] rounded-full border border-dashed border-emerald-400/25 sm:h-[216px] sm:w-[216px]"
          >
            <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-emerald-300 shadow-[0_0_8px_#10B981]" />
          </div>

          {/* CENTER OF ORBIT: Glowing Emerald Planet + Interactive Profile Photo */}
          <motion.div
            style={{
              x: coreShiftX,
              y: coreShiftY,
              transform: "translateZ(34px)",
              transformStyle: "preserve-3d",
            }}
            className="relative z-10 flex items-center justify-center"
          >
            {/* Outer Corona Glow */}
            <motion.div
              aria-hidden="true"
              animate={{
                scale: [0.95, 1.1, 0.95],
                opacity: [0.55, 0.88, 0.55],
              }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute h-40 w-40 rounded-full bg-gradient-to-tr from-emerald-500/40 via-teal-400/25 to-cyan-400/35 blur-2xl sm:h-52 sm:w-52"
            />

            {/* Luminous Layered CSS Emerald Planet */}
            <div className="emerald-planet relative flex h-32 w-32 items-center justify-center overflow-hidden rounded-full sm:h-44 sm:w-44">
              {/* Rotating Atmospheric Surface Shimmer */}
              <div
                aria-hidden="true"
                className="animate-planet-surface pointer-events-none absolute -inset-6 rounded-full opacity-55 [background:conic-gradient(from_45deg,transparent_0deg,rgba(167,243,208,0.28)_80deg,transparent_180deg,rgba(6,182,212,0.26)_270deg,transparent_360deg)] blur-md"
              />
              {/* Planet Rim Crescent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-emerald-200/40"
              />
            </div>

            {/* Glassmorphism Chalil Profile Frame Integrated Over Emerald Planet Core */}
            <motion.div
              whileHover={{ scale: 1.06, y: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              style={{ transform: "translateZ(26px)" }}
              className="group/avatar absolute flex flex-col items-center"
            >
              <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-emerald-200/40 bg-[#071114]/80 p-1 shadow-[0_18px_40px_rgba(0,0,0,0.78),0_0_25px_rgba(16,185,129,0.35)] backdrop-blur-xl sm:h-32 sm:w-32 sm:rounded-[1.35rem]">
                <div className="relative h-full w-full overflow-hidden rounded-xl sm:rounded-[1.05rem]">
                  {/* Seamless Futuristic Fallback */}
                  <img
                    src="/images/profile-placeholder.svg"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-center select-none"
                  />

                  {/* Chalil Actual Profile Photo (/images/profile-chalil.jpg) */}
                  {!photoError && (
                    <img
                      ref={imgRef}
                      src={PORTFOLIO_DATA.personal.profileImage}
                      alt={`Foto profil ${PORTFOLIO_DATA.personal.fullName}`}
                      onLoad={() => setPhotoLoaded(true)}
                      onError={() => setPhotoError(true)}
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 group-hover/avatar:scale-108 ${
                        photoLoaded ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  )}

                  {/* Subtle Emerald Glass Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-emerald-500/15 via-transparent to-white/15 opacity-70"
                  />
                </div>
              </div>

              {/* Micro Floating Identity Tag Under Portrait */}
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#060B10]/90 px-2.5 py-0.5 text-[9px] font-semibold tracking-wider text-emerald-200 shadow-lg backdrop-blur-md sm:text-[10px]">
                <Sparkles className="h-2.5 w-2.5 text-emerald-400" />
                <span>CHALIL • ACEH, ID</span>
              </div>
            </motion.div>
          </motion.div>

          {/* ORBIT TRACK 2 (Main Thought Orbit Plane + 4 Synchronized Counter-Rotating Cards) */}
          <div className="animate-orbit-cw pointer-events-none absolute z-20 h-[206px] w-[206px] rounded-full border border-emerald-400/20 shadow-[inset_0_0_30px_rgba(16,185,129,0.06)] sm:h-[312px] sm:w-[312px]">
            {thoughtCards.map((card) => {
              const pos = getOrbitCoordinates(card.angle);
              return (
                <div
                  key={card.id}
                  style={{ left: pos.left, top: pos.top }}
                  className="absolute flex h-0 w-0 items-center justify-center"
                >
                  {/* Synchronized Counter-Rotation Wrapper Keeps Card Text 100% Upright */}
                  <div className="animate-orbit-ccw pointer-events-auto">
                    <div className="w-[114px] rounded-xl border border-white/15 bg-[#070B12]/88 px-2.5 py-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:border-emerald-400/50 hover:bg-[#0A121C]/95 sm:w-[150px] sm:rounded-2xl sm:px-3.5 sm:py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
                        <p className="truncate text-[10px] font-bold tracking-tight text-white sm:text-[11px]">
                          {card.lead}
                        </p>
                      </div>
                      <p className="mt-0.5 text-[9px] leading-snug text-zinc-400 sm:text-[10.5px]">
                        — {card.sub}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
