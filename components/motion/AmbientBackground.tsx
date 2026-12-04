"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();

  const orbOneY = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const orbThreeY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const gridY = useTransform(scrollYProgress, [0, 1], ["0px", "-120px"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060608]"
    >
      {/* Subtle Architectural Grid with Scroll Parallax */}
      <motion.div
        style={{ y: gridY }}
        className="absolute -inset-x-0 -top-32 -bottom-32 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_40%,transparent_100%)]"
      />

      {/* Emerald Top-Left Parallax Aura */}
      <motion.div
        style={{ y: orbOneY }}
        className="absolute -left-40 -top-36 h-[520px] w-[520px] rounded-full bg-emerald-500/[0.09] blur-[130px]"
      />

      {/* Cyan Mid-Right Parallax Aura */}
      <motion.div
        style={{ y: orbTwoY }}
        className="absolute -right-44 top-[28%] h-[560px] w-[560px] rounded-full bg-cyan-500/[0.08] blur-[140px]"
      />

      {/* Deep Teal Bottom Aura */}
      <motion.div
        style={{ y: orbThreeY }}
        className="absolute left-[18%] bottom-[-180px] h-[460px] w-[620px] rounded-full bg-emerald-400/[0.06] blur-[150px]"
      />
    </div>
  );
}
