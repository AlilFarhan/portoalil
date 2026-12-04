"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Leaf,
  SearchCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import {
  PORTFOLIO_DATA,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolio";
import SpotlightCard from "@/components/motion/SpotlightCard";
import MagneticButton from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  switch (project.id) {
    case "pos-stok-umkm":
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-950/70 via-[#090F14] to-[#070B10] p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-[11px] text-emerald-300">
                POS.CLOUD // REALTIME
              </span>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              Sync Aktif
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2.5">
            <div className="col-span-2 rounded-xl border border-white/10 bg-black/40 p-2.5">
              <p className="text-[10px] text-zinc-400">Omzet Hari Ini</p>
              <p className="mt-0.5 text-sm font-bold text-white">
                Rp 4.850.000
              </p>
              <div className="mt-2.5 flex items-end gap-1.5 h-11">
                {[42, 65, 52, 85, 74, 96, 88].map((bar, i) => (
                  <span
                    key={i}
                    style={{ height: `${bar}%` }}
                    className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/30 to-emerald-400 transition-all duration-500 group-hover/card:from-emerald-400/50 group-hover/card:to-cyan-300"
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/40 p-2.5">
              <div>
                <p className="text-[10px] text-zinc-400">Stok Aman</p>
                <p className="mt-0.5 text-base font-extrabold text-emerald-400">
                  148 SKU
                </p>
              </div>
              <span className="rounded-lg bg-amber-500/15 px-1.5 py-1 text-[9px] text-amber-300">
                3 Reorder Alert
              </span>
            </div>
          </div>
        </div>
      );

    case "telegram-ai-agent-n8n":
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-950/70 via-[#090F16] to-emerald-950/40 p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-cyan-400" />
              <span className="font-mono text-[11px] text-cyan-300">
                n8n • TELEGRAM AI AGENT
              </span>
            </div>
            <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
              Webhook 200 OK
            </span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm border border-cyan-400/25 bg-cyan-500/15 px-3 py-2 text-[11px] text-cyan-100">
              &ldquo;Catat penjualan 15 cup Kopi Gayo & kirim ringkasan kas&rdquo;
            </div>
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-emerald-400/25 bg-black/45 px-3 py-2 text-[11px] text-zinc-200">
              <span className="font-semibold text-emerald-400">
                AI Agent:
              </span>{" "}
              Tersimpan ke Supabase. Laporan harian siap dikirim pukul 21:00 WIB.
            </div>
          </div>
        </div>
      );

    case "low-waste-eco-store":
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-teal-950/70 via-[#081112] to-cyan-950/40 p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-[11px] text-emerald-300">
                ECO-IMPACT TRACKER
              </span>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              Zero-Plastic
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 p-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">
                Sampah Plastik Dicegah
              </p>
              <p className="mt-1 text-xl font-extrabold text-white">
                12.450+{" "}
                <span className="text-xs font-medium text-emerald-400">
                  Kemasan Sekali Pakai
                </span>
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400/25 to-cyan-400/25 ring-1 ring-emerald-400/30">
              <Sparkles className="h-5 w-5 text-emerald-300" />
            </div>
          </div>
          <div className="mt-2.5 flex gap-2 text-[10px] text-zinc-400">
            <span className="rounded-md bg-white/[0.05] px-2 py-1">
              Refill Station Map
            </span>
            <span className="rounded-md bg-white/[0.05] px-2 py-1">
              Eco-Store Catalog
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-sky-950/60 via-[#090E16] to-emerald-950/50 p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <SearchCheck className="h-4 w-4 text-cyan-400" />
              <span className="font-mono text-[11px] text-cyan-300">
                UX CASE STUDY • FROZEN FOOD
              </span>
            </div>
            <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
              Usability 96%
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { step: "01. Riset", desc: "Persona & Pain Points" },
              { step: "02. Arsitektur", desc: "Katalog Stok Dingin" },
              { step: "03. Validasi", desc: "-52% Waktu Order" },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/10 bg-black/40 p-2.5"
              >
                <p className="font-mono text-[10px] font-semibold text-emerald-300">
                  {item.step}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-zinc-200">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Semua");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const { stop, start, scrollTo } = useSmoothScroll();

  const filteredProjects =
    activeCategory === "Semua"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

  // Lock smooth scroll & listen to Escape key when modal is open
  useEffect(() => {
    if (!selectedProject) {
      start();
      return;
    }
    stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      start();
    };
  }, [selectedProject, stop, start]);

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      {/* Header + Shared Layout Filter Tabs */}
      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            Featured Projects
          </span>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Karya Unggulan &{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Solusi Nyata
            </span>
          </h2>
        </motion.div>

        {/* Filter Tabs with layoutId="activeFilterPill" */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.7,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          role="tablist"
          aria-label="Filter Kategori Proyek"
          className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-2xl border border-white/10 bg-[#0A0D13]/90 p-1.5 backdrop-blur-xl lg:self-auto"
        >
          {PORTFOLIO_DATA.projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-300 sm:text-sm ${
                  isActive
                    ? "text-[#04110E]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-[0_0_24px_rgba(16,185,129,0.45)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Filtered Project Grid with AnimatePresence mode="popLayout" */}
      <motion.div
        layout
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              layoutId={`project-card-${project.id}`}
              initial={{ opacity: 0, scale: 0.93, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 28,
              }}
              onClick={() => setSelectedProject(project)}
              className="group/card cursor-pointer"
            >
              <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  {/* Custom Interactive Visual Header */}
                  <div className="transition-transform duration-500 group-hover/card:scale-[1.015]">
                    <ProjectVisualPreview project={project} />
                  </div>

                  {/* Meta Row */}
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      {project.year} • {project.role}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-3 text-xl font-bold text-white transition-colors group-hover/card:text-emerald-300 sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-cyan-300/90">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech Stack + View Detail Prompt */}
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-400 transition-transform duration-300 group-hover/card:translate-x-1">
                    <span>Detail</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Project Detail Modal with Shared Layout / Spring Zoom-In */}
      <AnimatePresence>
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Spring Zoom-In Modal Card */}
            <motion.div
              layoutId={`project-card-${selectedProject.id}`}
              data-lenis-prevent
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 28,
              }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0A0D14] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.9)] sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="absolute right-5 top-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-zinc-300 backdrop-blur-md transition-colors hover:border-emerald-400/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <ProjectVisualPreview project={selectedProject} />

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  {selectedProject.category}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {selectedProject.year} • {selectedProject.role}
                </span>
              </div>

              <h3
                id="modal-project-title"
                className="mt-3 text-2xl font-extrabold text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                {selectedProject.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {selectedProject.fullDescription}
              </p>

              {/* Key Metrics */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {selectedProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-base font-extrabold text-emerald-300 sm:text-lg">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  Sorotan Fitur & Solusi
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack & Action Buttons */}
              <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  {selectedProject.repoUrl && (
                    <MagneticButton
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      strength={0.2}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.09]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-cyan-400" />
                      <span>GitHub</span>
                    </MagneticButton>
                  )}

                  <MagneticButton
                    onClick={() => {
                      setSelectedProject(null);
                      setTimeout(() => scrollTo("#contact", -96), 120);
                    }}
                    strength={0.22}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-[#04110E] shadow-[0_0_24px_rgba(16,185,129,0.45)]"
                  >
                    <span>Diskusikan Serupa</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
