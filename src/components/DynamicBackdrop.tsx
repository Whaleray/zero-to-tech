"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useSiteStore } from "@/store/useSiteStore";

export function DynamicBackdrop() {
  const { motionEnabled } = useSiteStore();
  const { scrollYProgress } = useScroll();
  // 平滑阻尼滚动值，避免滚轮步进导致的瞬间跳变闪屏
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  // 仅驱动纯 opacity 交叉淡化，不做全屏 scale/translate 避免 GPU 合成层重建闪屏
  const scene1Opacity = useTransform(smoothProgress, [0.18, 0.58], [1, 0], {
    clamp: true,
  });
  const scene2Opacity = useTransform(smoothProgress, [0.18, 0.58], [0, 1], {
    clamp: true,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const scene1Src = `${basePath}${motionEnabled ? "/bg/scenery-loop.webp" : "/bg/scenery-still.jpg"}`;
  const scene2Src = `${basePath}${motionEnabled ? "/bg/scenery2-loop.webp" : "/bg/scenery2-still.jpg"}`;

  // 稳态 30fps Canvas 科技粒子层（降低 GPU 竞争，杜绝与 backdrop-filter 冲突闪屏）
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!motionEnabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999 };
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const count = Math.min(36, Math.floor((width * height) / 42000));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.12 - Math.random() * 0.25,
      r: 1.2 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    let lastTime = 0;
    const render = (now: number) => {
      animId = requestAnimationFrame(render);
      if (document.hidden || now - lastTime < 33) return;
      lastTime = now;

      frame += 0.03;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const alpha = 0.28 + 0.42 * (0.5 + 0.5 * Math.sin(frame * 2 + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${alpha.toFixed(2)})`;
        ctx.fill();

        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${((1 - mdist / 140) * 0.3).toFixed(2)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 105) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(103, 232, 249, ${((1 - dist / 105) * 0.14).toFixed(2)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [motionEnabled]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060d1f]"
      style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
    >
      {/* 第二层背景（极光松林银河夜景，常驻 DOM，仅通过 opacity 淡入） */}
      <motion.div
        style={{ opacity: scene2Opacity, transform: "translateZ(0)" }}
        className="absolute inset-0"
      >
        <img
          src={scene2Src}
          alt=""
          decoding="sync"
          className="h-full w-full object-cover object-center saturate-110 brightness-[0.95]"
        />
      </motion.div>

      {/* 第一层背景（雪山极光湖畔，常驻 DOM，仅通过 opacity 淡出） */}
      <motion.div
        style={{ opacity: scene1Opacity, transform: "translateZ(0)" }}
        className="absolute inset-0"
      >
        <img
          src={scene1Src}
          alt=""
          decoding="sync"
          className="h-full w-full object-cover object-center saturate-115 brightness-[0.98]"
        />
      </motion.div>

      {/* 轻薄暗角遮罩 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,13,31,0.28) 0%, rgba(6,13,31,0.14) 45%, rgba(6,13,31,0.44) 100%)",
        }}
      />

      {/* 极淡科技网格 */}
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(186,230,253,0.20) 1px, transparent 1px), linear-gradient(90deg, rgba(186,230,253,0.20) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 50% 40%, black 15%, transparent 80%)",
        }}
      />

      {/* 稳态 30fps 交互粒子层 */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
