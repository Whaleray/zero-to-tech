"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Github, Pause, Play, Waves } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useSiteStore } from "@/store/useSiteStore";

export function Navbar() {
  const { motionEnabled, toggleMotion } = useSiteStore();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="glass-panel relative flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:px-5">
          <motion.div
            style={{ scaleX }}
            className="absolute inset-x-4 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-emerald-300 via-sky-300 to-indigo-400"
          />

          <a
            href="#top"
            className="group flex items-center gap-2.5 rounded-lg text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-300/35 transition group-hover:bg-sky-400/25">
              <Waves className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight">
                Whaleray
              </span>
              <span className="font-mono-code block text-[11px] text-slate-300/80">
                @Whaleray
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {[
              { href: "#pillars", label: "Focus" },
              { href: "#projects", label: "Practice" },
              { href: "#notes", label: "Notes" },
              { href: "#stack", label: "Stack" },
              { href: "#signal", label: "Contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="cursor-pointer rounded-lg px-3 py-1.5 text-sm text-slate-200 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleMotion}
              aria-label={motionEnabled ? "Pause motion" : "Enable motion"}
              title={motionEnabled ? "Pause motion" : "Enable motion"}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/8 text-slate-200 ring-1 ring-white/15 transition hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              {motionEnabled ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-3 text-xs font-medium text-slate-100 ring-1 ring-white/15 transition hover:bg-white/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Github className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
