"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Eye,
  LayoutGrid,
  List,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/profile";
import { useSiteStore } from "@/store/useSiteStore";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & Agents",
  "Computer Vision",
];

function CategoryIcon({ cat }: { cat: ProjectItem["category"] }) {
  if (cat === "AI & Agents") return <Sparkles className="h-4 w-4 text-sky-300" />;
  return <Eye className="h-4 w-4 text-cyan-300" />;
}

function SpotlightCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
}) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.button
      initial={{ opacity: 0.9, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      type="button"
      onClick={() => onSelect(project)}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className="glass-panel group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-sky-400/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(56,189,248,0.16), transparent 65%)`,
        }}
      />

      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 px-2.5 py-1 text-xs text-slate-200 ring-1 ring-white/12">
            <CategoryIcon cat={project.category} />
            {project.category}
          </span>
          <span className="font-mono-code text-xs text-slate-300">
            {project.language} · {project.year}
          </span>
        </div>

        <h3 className="flex items-center gap-2 text-lg font-semibold text-white group-hover:text-sky-200">
          {project.name}
          <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
        </h3>
        <p className="mt-1 text-sm font-medium text-sky-300/95">
          {project.tagline}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-200/85">
          {project.description}
        </p>
      </div>

      <div className="relative z-10 mt-5 space-y-3">
        {project.metrics && (
          <div className="font-mono-code rounded-xl bg-slate-950/55 px-3 py-2 text-[11px] text-cyan-200 ring-1 ring-sky-400/20">
            {project.metrics}
          </div>
        )}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-white/8 px-2 py-0.5 text-[11px] text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

export function ProjectShowcase() {
  const { activeCategory, setActiveCategory, selectedProject, setSelectedProject } =
    useSiteStore();
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="scroll-mt-28 py-16">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sky-300">
            <Code2 className="h-3.5 w-3.5" />
            Technical Practice
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl">
            Technical Practice
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-200/90">
            Hands-on experiments and engineering repositories. Switch between card and compact index views.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* 分类筛选 */}
          <div
            className="glass-panel flex flex-wrap items-center gap-1 rounded-2xl p-1.5"
            role="tablist"
            aria-label="技术实践分类筛选"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative cursor-pointer rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                    active ? "text-white" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFilterPill"
                      className="absolute inset-0 -z-10 rounded-xl bg-sky-500/25 ring-1 ring-sky-400/45"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>

          {/* 卡片/索引视图切换 */}
          <div
            className="glass-panel flex items-center gap-1 rounded-2xl p-1.5"
            role="group"
            aria-label="视图切换"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="卡片视图"
              title="卡片视图"
              className={`cursor-pointer rounded-xl p-1.5 transition ${
                viewMode === "grid"
                  ? "bg-sky-400/25 text-white ring-1 ring-sky-300/40"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-label="紧凑索引视图"
              title="紧凑索引视图"
              className={`cursor-pointer rounded-xl p-1.5 transition ${
                viewMode === "index"
                  ? "bg-sky-400/25 text-white ring-1 ring-sky-300/40"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {filtered.map((project) => (
            <SpotlightCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel divide-y divide-white/10 overflow-hidden rounded-2xl">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group flex w-full cursor-pointer flex-col gap-2 px-5 py-4 text-left transition hover:bg-white/6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono-code text-xs text-slate-400">
                    {project.year}
                  </span>
                  <span className="text-base font-semibold text-white group-hover:text-sky-200">
                    {project.name}
                  </span>
                  <span className="rounded-md bg-white/8 px-2 py-0.5 text-[11px] text-sky-200">
                    {project.category}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm text-slate-300">
                  {project.tagline}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                {project.metrics && (
                  <span className="font-mono-code hidden text-xs text-cyan-200/90 lg:inline">
                    {project.metrics}
                  </span>
                )}
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-sky-300" />
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 项目详情弹窗 */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative w-full max-w-xl rounded-3xl p-6 shadow-2xl sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="关闭弹窗"
                className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 text-xs text-sky-300">
                <Cpu className="h-4 w-4" />
                <span>{selectedProject.category}</span>
                <span className="text-slate-500">·</span>
                <span className="font-mono-code text-slate-300">
                  {selectedProject.language}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-bold text-white"
              >
                {selectedProject.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-sky-300">
                {selectedProject.tagline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                {selectedProject.description}
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="font-mono-code text-xs uppercase tracking-wider text-slate-400">
                  Key Notes
                </div>
                <ul className="space-y-2 text-sm text-slate-200">
                  {selectedProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                >
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
