"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { NOTES, PROFILE, PROJECTS } from "@/data/profile";
import { useSiteStore } from "@/store/useSiteStore";

interface TermLine {
  id: number;
  type: "cmd" | "out";
  text: string;
}

const INITIAL_LINES: TermLine[] = [
  { id: 1, type: "cmd", text: "whoami" },
  {
    id: 2,
    type: "out",
    text: `${PROFILE.handle} · ${PROFILE.role}`,
  },
  { id: 3, type: "cmd", text: "ls ~/repos" },
  {
    id: 4,
    type: "out",
    text: "Mini-rsi-coder/  learn-opencv/  learn-pytorch/  cs61a/  CS231n-notes/  CPL-Notes/",
  },
  {
    id: 5,
    type: "out",
    text: "Type 'help' for commands (projects / notes / email / stack / ping)",
  },
];

export function InteractiveTerminal() {
  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const { incrementSonar } = useSiteStore();

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setLines([]);
      return;
    }

    let reply = `Command not found: ${cmd}. Type 'help' to list available commands.`;
    if (cmd === "help") {
      reply = "Available: whoami | email | projects | notes | stack | ping | clear";
    } else if (cmd === "whoami") {
      reply = `${PROFILE.handle} @ Nanjing · NJU Undergrad · RoboMaster Vision`;
    } else if (cmd === "email") {
      reply = `Email: ${PROFILE.email}`;
    } else if (cmd === "projects") {
      reply = PROJECTS.map((p) => `• ${p.name} (${p.language}) — ${p.tagline}`).join("\n");
    } else if (cmd === "notes") {
      reply = NOTES.map((n) => `• ${n.name} — ${n.topic}`).join("\n");
    } else if (cmd === "stack") {
      reply = "Core: Python / C / Git  |  Active: OpenCV / PyTorch / Next.js";
    } else if (cmd === "ping") {
      incrementSonar();
      reply = "PONG! Signal received (200 OK)";
    }

    const now = Date.now();
    setLines((prev) => [
      ...prev.slice(-10),
      { id: now, type: "cmd", text: raw.trim() },
      { id: now + 1, type: "out", text: reply },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.25 }}
      className="glass-panel-strong flex h-full flex-col overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/45 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="font-mono-code flex items-center gap-1.5 text-xs text-slate-300">
          <Terminal className="h-3.5 w-3.5 text-sky-400" />
          <span>whaleray@home:~</span>
        </div>
        <div className="flex gap-1.5">
          {["projects", "notes"].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => runCommand(quick)}
              className="font-mono-code cursor-pointer rounded bg-white/8 px-2 py-0.5 text-[10px] text-sky-200 transition hover:bg-sky-400/25"
            >
              {quick}
            </button>
          ))}
        </div>
      </div>

      <div className="font-mono-code max-h-[260px] flex-1 space-y-2.5 overflow-y-auto p-4 text-xs leading-relaxed text-slate-200">
        {lines.map((line) => (
          <div key={line.id} className="whitespace-pre-wrap">
            {line.type === "cmd" ? (
              <div className="text-sky-300">
                <span className="mr-2 text-emerald-400">$</span>
                {line.text}
              </div>
            ) : (
              <div className="pl-4 text-slate-200/90">{line.text}</div>
            )}
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="font-mono-code flex items-center gap-2 border-t border-white/10 bg-slate-950/55 px-4 py-2.5 text-xs"
      >
        <span className="text-emerald-400">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type help / projects / notes / email / ping ..."
          aria-label="交互式终端输入框"
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-400 focus:outline-none"
        />
      </form>
    </motion.div>
  );
}
