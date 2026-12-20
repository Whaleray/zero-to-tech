"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, FileText } from "lucide-react";
import { NOTES } from "@/data/profile";

export function NotesShowcase() {
  return (
    <section id="notes" className="scroll-mt-28 py-16">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono-code inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan-300">
            <BookOpen className="h-3.5 w-3.5" />
            Study Notes
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl">
            Study Notes &amp; Coursework
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-200/90">
            Kept separate from code experiments — lecture notes, derivations, and coursework archives.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {NOTES.map((note, idx) => (
          <motion.a
            key={note.id}
            href={note.repoUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0.92, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.32, delay: idx * 0.06 }}
            className="glass-panel group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/12 px-2.5 py-1 text-[11px] font-medium text-cyan-200 ring-1 ring-cyan-300/25">
                  <FileText className="h-3 w-3" />
                  {note.format} · {note.updated}
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-200" />
              </div>

              <h3 className="text-lg font-semibold text-white group-hover:text-cyan-200">
                {note.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-cyan-200/90">
                {note.topic}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200/85">
                {note.summary}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-code rounded-md bg-slate-950/45 px-2 py-0.5 text-[11px] text-slate-200 ring-1 ring-white/10"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
