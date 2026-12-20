export type ProjectCategory = "All" | "AI & Agents" | "Computer Vision";

export interface PillarItem {
  num: string;
  title: string;
  subtitle: string;
  summary: string;
  targetSection: string;
  filterCategory?: ProjectCategory;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  language: string;
  year: string;
  highlights: string[];
  tags: string[];
  repoUrl: string;
  metrics?: string;
}

export interface NoteItem {
  id: string;
  name: string;
  topic: string;
  summary: string;
  tags: string[];
  repoUrl: string;
  format: string;
  updated: string;
}

export interface StackGroup {
  group: string;
  badge: string;
  tone: "cyan" | "sky" | "indigo";
  summary: string;
  items: string[];
}

export const PROFILE = {
  handle: "Whaleray",
  alias: "Leviathan",
  role: "Undergraduate at Nanjing University · RoboMaster Vision",
  status: "Open to AI, Computer Vision & Robotics",
  location: "Nanjing, China",
  email: "261830131@smail.nju.edu.cn",
  githubUrl: "https://github.com/Whaleray",
  bio: "Freshman at Nanjing University and member of the RoboMaster Vision team. Building small experiments in computer vision, deep learning, and LLM agents while documenting coursework notes in public.",
  heroMetrics: [
    { label: "Affiliation", value: "NJU · Undergrad" },
    { label: "Team", value: "RM Vision" },
    { label: "Practice", value: "3 Active Repos" },
    { label: "Notes", value: "3 Study Archives" },
  ],
};

export const PILLARS: PillarItem[] = [
  {
    num: "01",
    title: "Vision & Robotics",
    subtitle: "OpenCV · Calibration · PnP",
    summary:
      "Classical vision pipelines for RoboMaster — camera calibration, 3D–2D PnP pose estimation, and real-time armor detection.",
    targetSection: "#projects",
    filterCategory: "Computer Vision",
  },
  {
    num: "02",
    title: "AI & Agents",
    subtitle: "PyTorch · Self-Refine · Eval",
    summary:
      "Hands-on PyTorch image classification experiments and controlled benchmarks for coding-agent feedback & lesson evolution.",
    targetSection: "#projects",
    filterCategory: "AI & Agents",
  },
  {
    num: "03",
    title: "Coursework & Notes",
    subtitle: "CS231n · CS61A · CPL C",
    summary:
      "Structured markdown notes, derivations, and programming coursework archived cleanly for long-term review.",
    targetSection: "#notes",
  },
];

// Section 1: Technical Practice (3 focused repos)
export const PROJECTS: ProjectItem[] = [
  {
    id: "mini-rsi-coder",
    name: "Mini-rsi-coder",
    tagline: "Feedback strategies & multi-generation lesson evolution for coding agents",
    description:
      "Controlled benchmark comparing Single-Shot (G0), Naive Retry (G1), Self-Refine (G2), and Frozen Lessons (G3) with isolated subprocess grading, rule pruning, and amortized token cost analysis.",
    category: "AI & Agents",
    language: "Python",
    year: "2026",
    metrics: "Pass@1: 33.3% → 83.3% · Avg Rounds: 1.17",
    highlights: [
      "Strict Dev/Test split with leakage guard to isolate feedback & lesson variables",
      "Multi-generation rule scoring, pruning, and evolution curve visualization",
      "Amortized token cost & break-even analysis against Self-Refine",
    ],
    tags: ["LLM Agent", "Self-Refine", "Python"],
    repoUrl: "https://github.com/Whaleray/Mini-rsi-coder",
  },
  {
    id: "learn-opencv",
    name: "learn-opencv",
    tagline: "Computer vision practice & RoboMaster armor detection pipeline",
    description:
      "Modular OpenCV engineering repository covering image filtering, camera calibration, PnP spatial pose estimation, armor light-bar detection, and motion prediction.",
    category: "Computer Vision",
    language: "Python",
    year: "2026",
    metrics: "Calibration · PnP · Armor Tracking",
    highlights: [
      "End-to-end camera intrinsics calibration and 3D–2D PnP solver",
      "Modular RoboMaster armor recognition and motion prediction scripts",
    ],
    tags: ["OpenCV", "RoboMaster", "PnP"],
    repoUrl: "https://github.com/Whaleray/learn-opencv",
  },
  {
    id: "learn-pytorch",
    name: "learn-pytorch",
    tagline: "PyTorch fundamentals & CIFAR-10 CNN comparative experiments",
    description:
      "From-scratch PyTorch practice covering custom data pipelines, neural network building blocks, and controlled CNN architecture comparisons on CIFAR-10.",
    category: "AI & Agents",
    language: "Python",
    year: "2026",
    metrics: "CIFAR-10 Top-1: 87.47%",
    highlights: [
      "Custom Dataset/DataLoader pipelines and data augmentation ablations",
      "Systematic comparison of CNN depth, regularization, and LR schedules",
    ],
    tags: ["PyTorch", "CNN", "CIFAR-10"],
    repoUrl: "https://github.com/Whaleray/learn-pytorch",
  },
];

// Section 2: Study Notes (cs61a moved here, Profile README removed)
export const NOTES: NoteItem[] = [
  {
    id: "cs231n-notes",
    name: "CS231n-notes",
    topic: "Deep Learning for Computer Vision",
    summary:
      "Structured study notes from Stanford CS231n covering backpropagation, convolutional architectures, optimization, and visual representations.",
    tags: ["CS231n", "CNN", "Backprop"],
    repoUrl: "https://github.com/Whaleray/CS231n-notes",
    format: "Course Notes",
    updated: "2026.11",
  },
  {
    id: "cs61a",
    name: "cs61a",
    topic: "Structure & Interpretation of Computer Programs",
    summary:
      "UC Berkeley CS61A study notes and coursework archive — higher-order functions, recursion, tree abstraction, Hog/Cats/Ants, and interpreters.",
    tags: ["CS61A", "Python", "SICP"],
    repoUrl: "https://github.com/Whaleray/cs61a",
    format: "Course Archive",
    updated: "2026.11",
  },
  {
    id: "cpl-notes",
    name: "CPL-Notes",
    topic: "C Programming Language (NJU)",
    summary:
      "Lecture notes, pointer & memory pitfalls, and exam problem patterns organized for the NJU C Programming Language course.",
    tags: ["C", "CPL", "NJU"],
    repoUrl: "https://github.com/Whaleray/CPL-Notes",
    format: "Lecture Notes",
    updated: "2026.11",
  },
];

export const TECH_STACK: StackGroup[] = [
  {
    group: "Daily Drivers",
    badge: "Core",
    tone: "cyan",
    summary: "Languages and tools I rely on every day for coursework, experiments, and version control.",
    items: ["Python", "C", "Git / GitHub", "VS Code", "CLion", "LaTeX / Markdown"],
  },
  {
    group: "Practicing",
    badge: "Active",
    tone: "sky",
    summary: "Libraries and engineering workflows I am actively building with in projects and RM Vision.",
    items: ["OpenCV", "PyTorch", "Calibration & PnP", "NumPy", "C++", "Next.js / React"],
  },
  {
    group: "Exploring",
    badge: "Next",
    tone: "indigo",
    summary: "Directions I am currently reading about and testing through small prototypes.",
    items: ["LLM Agent Eval", "Self-Refine / RSI", "ROS 2", "Interactive Motion UI"],
  },
];
