"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Layers, Mail, Radio, Sparkles } from "lucide-react";
import { PROFILE, TECH_STACK } from "@/data/profile";
import { useSiteStore } from "@/store/useSiteStore";

const TONE_DOT = {
  cyan: "bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.8)]",
  sky: "bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.8)]",
  indigo: "bg-violet-300 shadow-[0_0_8px_rgba(196,181,253,0.8)]",
};

const TONE_BADGE = {
  cyan: "bg-emerald-400/12 text-emerald-200 ring-emerald-300/30",
  sky: "bg-sky-400/12 text-sky-200 ring-sky-300/30",
  indigo: "bg-violet-400/12 text-violet-200 ring-violet-300/30",
};

export function JourneyAndStack() {
  const { motionEnabled, sonarCount, incrementSonar } = useSiteStore();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const fireSonar = () => {
    incrementSonar();
    if (!motionEnabled) return;
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.72 },
      colors: ["#38bdf8", "#34d399", "#818cf8", "#e0f2fe"],
      scalar: 0.9,
      ticks: 160,
    });
  };

  return (
    <>
      {/* Tools & Stack */}
      <section id="stack" className="scroll-mt-28 py-16">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sky-300">
              <Layers className="h-3.5 w-3.5" />
              Tools &amp; Stack
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl">
              Tools &amp; Current Focus
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-200/85">
            <span className="inline-flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${TONE_DOT.cyan}`} /> Daily Drivers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${TONE_DOT.sky}`} /> Practicing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${TONE_DOT.indigo}`} /> Exploring
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TECH_STACK.map((col, idx) => (
            <motion.div
              key={col.group}
              initial={motionEnabled ? { opacity: 0.92, y: 10 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.32, delay: idx * 0.06 }}
              className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-sky-300/45"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 rounded-full ${TONE_DOT[col.tone]}`} />
                    <h3 className="text-base font-semibold text-white">{col.group}</h3>
                  </div>
                  <span
                    className={`font-mono-code rounded-full px-2.5 py-0.5 text-[11px] ring-1 ${TONE_BADGE[col.tone]}`}
                  >
                    {col.badge}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-200/80">
                  {col.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {col.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl bg-slate-950/50 px-3 py-1.5 text-xs font-medium text-slate-100 ring-1 ring-white/12 transition hover:text-sky-200 hover:ring-sky-300/45"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section id="signal" className="scroll-mt-28 py-16">
        <div className="glass-panel-strong relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-400/12 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-sky-500/15 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-300/40">
              {motionEnabled && (
                <span className="animate-sonar-ring absolute inset-0 rounded-2xl border border-sky-300/50" />
              )}
              <Radio className="h-6 w-6" />
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get in Touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
              Always happy to connect with folks working on computer vision, deep learning, RoboMaster, or interesting side projects.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={fireSonar}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-300 to-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_8px_30px_rgba(56,189,248,0.3)] transition hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                Send a Signal ({sonarCount})
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                <Mail className="h-4 w-4 text-sky-300" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-white/8 px-4 py-3 text-sm font-medium text-slate-200 ring-1 ring-white/15 transition hover:bg-white/15 hover:text-white"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-300" />
                    Copy Email
                  </>
                )}
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
              >
                <Github className="h-4 w-4" />
                GitHub @Whaleray
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
