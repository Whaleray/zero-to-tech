"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Compass } from "lucide-react";
import { PILLARS } from "@/data/profile";
import { useSiteStore } from "@/store/useSiteStore";

export function PillarsSection() {
  const { motionEnabled, setActiveCategory } = useSiteStore();

  const handleJump = (
    targetSection: string,
    filterCategory?: (typeof PILLARS)[number]["filterCategory"]
  ) => {
    if (filterCategory) {
      setActiveCategory(filterCategory);
    }
    const el = document.querySelector(targetSection);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pillars" className="scroll-mt-28 py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <span className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-sky-300">
            <Compass className="h-3.5 w-3.5" />
            Focus Areas
          </span>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white drop-shadow-sm sm:text-3xl">
            Three Pillars of My Work
          </h2>
        </div>
        <span className="font-mono-code hidden text-xs text-slate-300/80 sm:inline">
          Click to jump &amp; filter ↓
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PILLARS.map((pillar, idx) => (
          <motion.button
            key={pillar.num}
            type="button"
            onClick={() => handleJump(pillar.targetSection, pillar.filterCategory)}
            initial={motionEnabled ? { opacity: 0.92, y: 8 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="glass-panel group flex cursor-pointer flex-col justify-between rounded-2xl p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-sky-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs font-semibold text-emerald-300">
                  {pillar.num}
                </span>
                <ArrowDownRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-sky-300" />
              </div>
              <h3 className="mt-2.5 text-base font-semibold text-white group-hover:text-sky-200">
                {pillar.title}
              </h3>
              <p className="font-mono-code text-[11px] text-sky-300/85">
                {pillar.subtitle}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-200/85">
                {pillar.summary}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
