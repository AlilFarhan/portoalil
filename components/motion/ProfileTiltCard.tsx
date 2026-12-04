"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Cpu, MapPin, Sparkles } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ProfileTiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  // Check cached image load state cleanly on mount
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

  // Normalized mouse coordinates [-0.5, 0.5]
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for 3D tilt & glare
  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D Tilt Angles
  const rotateX = useTransform(smoothY, [-0.5, 0.5], ["11deg", "-11deg"]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], ["-11deg", "11deg"]);

  // Soft Moving Glare Coordinates (0% - 100%)
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["15%", "85%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["15%", "85%"]);
  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.20), rgba(16, 185, 129, 0.10) 40%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pctX = (e.clientX - rect.left) / rect.width - 0.5;
    const pctY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(pctX);
    mouseY.set(pctY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[390px] lg:max-w-[420px]"
      style={{ perspective: "1200px" }}
    >
      {/* Breathing Ambient Emerald-Cyan Aura Behind Frame */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [0.96, 1.08, 0.96],
          opacity: [0.42, 0.75, 0.42],
        }}
        transition={{
          duration: 5.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-emerald-500/35 via-teal-400/20 to-cyan-500/35 blur-3xl"
      />

      {/* Interactive 3D Magnetic Tilt Frame */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, scale: 0.93, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="group relative rounded-3xl p-[1.5px] bg-gradient-to-br from-emerald-400/50 via-white/15 to-cyan-400/50 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
      >
        {/* Inner Glassmorphism Container */}
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[#0A0E14]/90 backdrop-blur-2xl">
          {/* Sleek Illustrated Placeholder (Always rendered smoothly underneath) */}
          <img
            src="/images/profile-placeholder.svg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center select-none"
          />

          {/* Actual Profile Photo (/images/profile-chalil.jpg) */}
          {!photoError && (
            <img
              ref={imgRef}
              src={PORTFOLIO_DATA.personal.profileImage}
              alt={`Foto profil ${PORTFOLIO_DATA.personal.fullName}`}
              onLoad={() => setPhotoLoaded(true)}
              onError={() => setPhotoError(true)}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 group-hover:scale-[1.03] ${
                photoLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {/* Stylized Identity Overlay When Placeholder Is Active */}
          {!photoLoaded && (
            <div className="pointer-events-none absolute inset-x-0 top-6 flex justify-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-3 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-md">
                <Sparkles className="h-3 w-3 text-emerald-400" />
                <span>Siap untuk /images/profile-chalil.jpg</span>
              </span>
            </div>
          )}

          {/* Cinematic Bottom Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#060608] via-[#060608]/65 to-transparent"
          />

          {/* Soft Cursor-Following Glare Layer */}
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground }}
            className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-95 mix-blend-screen"
          />

          {/* Bottom Inside Card Identity Caption */}
          <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
                Creative Technologist
              </p>
              <h2 className="mt-0.5 text-xl font-bold tracking-tight text-white">
                {PORTFOLIO_DATA.personal.fullName}
              </h2>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#10B981]" />
            </div>
          </div>
        </div>

        {/* Floating 3D Badge Top-Right: Full-Stack & AI Builder */}
        <motion.div
          style={{ transform: "translateZ(44px)" }}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-3 top-7 z-20 flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-[#080C12]/85 px-3.5 py-2 text-xs font-semibold text-white shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:-right-6"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
            <Cpu className="h-3.5 w-3.5" />
          </span>
          <span>{PORTFOLIO_DATA.hero.floatingBadges.topRight}</span>
        </motion.div>

        {/* Floating 3D Badge Bottom-Left: Banda Aceh, ID */}
        <motion.div
          style={{ transform: "translateZ(38px)" }}
          animate={{ y: [0, 5, 0] }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.6,
          }}
          className="pointer-events-none absolute -left-3 bottom-20 z-20 flex items-center gap-2 rounded-2xl border border-cyan-400/30 bg-[#080C12]/85 px-3.5 py-2 text-xs font-semibold text-zinc-100 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:-left-6"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
            <MapPin className="h-3.5 w-3.5" />
          </span>
          <span>{PORTFOLIO_DATA.hero.floatingBadges.bottomLeft}</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
