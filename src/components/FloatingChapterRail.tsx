"use client";

import { useEffect, useState } from "react";
import { useScroll } from "framer-motion";

const CHAPTERS = [
  { id: "top", label: "Intro" },
  { id: "pillars", label: "Focus" },
  { id: "projects", label: "Practice" },
  { id: "notes", label: "Notes" },
  { id: "stack", label: "Stack" },
  { id: "signal", label: "Contact" },
];

export function FloatingChapterRail() {
  const [activeId, setActiveId] = useState("top");
  const [sceneLabel, setSceneLabel] = useState("01 · Alpine Aurora");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setSceneLabel(v < 0.36 ? "01 · Alpine Aurora" : "02 · Pine Valley Night");
    });

    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      unsub();
      observer.disconnect();
    };
  }, [scrollYProgress]);

  return (
    <aside
      aria-label="页面章节导览"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex xl:flex-col xl:items-end xl:gap-3"
    >
      <div className="glass-panel flex flex-col gap-1.5 rounded-2xl px-3 py-3">
        {CHAPTERS.map((ch) => {
          const active = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className={`group flex items-center justify-end gap-2 rounded-lg px-2 py-1 text-[11px] transition ${
                active
                  ? "font-semibold text-sky-200"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span className="font-mono-code">{ch.label}</span>
              <span
                className={`h-1.5 rounded-full transition-all ${
                  active
                    ? "w-4 bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.9)]"
                    : "w-1.5 bg-slate-500/70 group-hover:bg-slate-300"
                }`}
              />
            </a>
          );
        })}
      </div>

      <div className="glass-panel font-mono-code rounded-xl px-2.5 py-1.5 text-[10px] text-emerald-200/90">
        {sceneLabel}
      </div>
    </aside>
  );
}
