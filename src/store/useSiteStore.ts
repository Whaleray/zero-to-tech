"use client";

import { create } from "zustand";
import type { ProjectCategory, ProjectItem } from "@/data/profile";

interface SiteState {
  motionEnabled: boolean;
  activeCategory: ProjectCategory;
  selectedProject: ProjectItem | null;
  sonarCount: number;
  toggleMotion: () => void;
  setActiveCategory: (cat: ProjectCategory) => void;
  setSelectedProject: (project: ProjectItem | null) => void;
  incrementSonar: () => void;
}

export const useSiteStore = create<SiteState>((set) => ({
  motionEnabled: true,
  activeCategory: "All",
  selectedProject: null,
  sonarCount: 42,
  toggleMotion: () => set((s) => ({ motionEnabled: !s.motionEnabled })),
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  setSelectedProject: (selectedProject) => set({ selectedProject }),
  incrementSonar: () => set((s) => ({ sonarCount: s.sonarCount + 1 })),
}));
