"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Github, Mail, MapPin, Sparkles } from "lucide-react";
import { DynamicBackdrop } from "@/components/DynamicBackdrop";
import { FloatingChapterRail } from "@/components/FloatingChapterRail";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";
import { JourneyAndStack } from "@/components/JourneyAndStack";
import { Navbar } from "@/components/Navbar";
import { NotesShowcase } from "@/components/NotesShowcase";
import { PillarsSection } from "@/components/PillarsSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { PROFILE } from "@/data/profile";

export default function HomePage() {
  return (
    <div id="top" className="relative min-h-screen">
      <DynamicBackdrop />
      <Navbar />
      <FloatingChapterRail />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
        {/* Hero */}
        <section className="grid grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12 lg:py-14">
          <div className="space-y-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full bg-sky-400/12 px-3.5 py-1.5 text-xs font-medium text-sky-200 ring-1 ring-sky-400/30"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-300" />
              </span>
              <span>{PROFILE.status}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-6xl">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-emerald-200 bg-clip-text text-transparent">
                  {PROFILE.handle}
                </span>
                <span className="mt-2 block text-xl font-medium text-slate-200 sm:text-2xl">
                  {PROFILE.role}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-xl text-base leading-relaxed text-slate-200/90"
            >
              {PROFILE.bio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_28px_rgba(56,189,248,0.35)] transition hover:bg-sky-300"
              >
                <Sparkles className="h-4 w-4" />
                Explore Practice
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#notes"
                className="glass-panel inline-flex cursor-pointer items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/50 hover:bg-white/10"
              >
                Study Notes
                <ArrowDownRight className="h-4 w-4 text-cyan-300" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-panel inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white transition hover:border-sky-400/45 hover:bg-white/10"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-panel inline-flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-sm text-slate-100 transition hover:border-sky-300/45 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-sky-300" />
                <span className="font-mono-code text-xs sm:text-sm">Email</span>
              </a>
            </motion.div>

            {/* Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4"
            >
              {PROFILE.heroMetrics.map((m) => (
                <div
                  key={m.label}
                  className="glass-panel rounded-2xl px-3.5 py-3"
                >
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-slate-400">
                    {m.label}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-slate-100">
                    {m.value}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <InteractiveTerminal />
          </div>
        </section>

        <PillarsSection />
        <ProjectShowcase />
        <NotesShowcase />
        <JourneyAndStack />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#050b18]/55 py-8 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-300 sm:flex-row sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-sky-400" />
            <span>
              {PROFILE.location} · {PROFILE.handle}
            </span>
            <span className="text-slate-500">·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono-code text-sky-200 hover:underline"
            >
              {PROFILE.email}
            </a>
          </div>
          <div className="font-mono-code text-slate-300/80">
            Next.js · React · Zustand · Framer Motion
          </div>
        </div>
      </footer>
    </div>
  );
}
