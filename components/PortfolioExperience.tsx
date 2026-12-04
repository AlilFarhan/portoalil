"use client";

import React, { useState } from "react";
import Preloader from "@/components/Preloader";
import AmbientBackground from "@/components/motion/AmbientBackground";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import AboutBentoSection from "@/components/sections/AboutBentoSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import CreativeLabSection from "@/components/sections/CreativeLabSection";
import ContactFooterSection from "@/components/sections/ContactFooterSection";

export default function PortfolioExperience() {
  const [heroReady, setHeroReady] = useState(false);

  return (
    <>
      {/* Cinematic Orbital Preloader (~2.2s, click anywhere to skip) */}
      <Preloader onRevealStart={() => setHeroReady(true)} />

      <main className="relative min-h-screen overflow-x-clip bg-[#050507] text-zinc-100">
        {/* Scroll-Linked Cosmic Parallax Ambient Background */}
        <AmbientBackground />

        {/* 1. Floating Glass Navbar */}
        <Navbar isReady={heroReady} />

        {/* 2. Split Hero Section with Word-by-Word Reveal & Editorial Orbital Artboard */}
        <HeroSection isReady={heroReady} />

        {/* 3. Interactive About Topics & Cursor Spotlight Bento Grid + Marquee */}
        <AboutBentoSection />

        {/* 4. Featured Projects with Shared Layout Filter Pills & Spring Modal */}
        <ProjectsSection />

        {/* 5. Creative & Visual Lab (9:16 Vertical AI Video & Storyboard) */}
        <CreativeLabSection />

        {/* 6. Collaboration Contact Card & Minimalist Footer */}
        <ContactFooterSection />
      </main>
    </>
  );
}
