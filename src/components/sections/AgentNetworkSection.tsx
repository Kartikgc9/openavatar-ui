"use client";

/**
 * AgentNetworkSection — avatar character node network diagram
 * Shows each specialized agent as a styled avatar circle on concentric orbital rings.
 * Inspired by multi-agent network visual: inner orbit (3 agents), outer orbit (3 agents).
 * Traces to: Docs/07_AGENT_ORCHESTRATION_ARCHITECTURE.md
 */

import Image from "next/image";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, Code2, Brain, ListTree, BookOpen, Sparkles, Network } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GradientText } from "@/components/ui/GradientText";
import type { LucideIcon } from "lucide-react";

interface AgentNode {
  id: string;
  label: string;
  desc: string;
  icon: LucideIcon;
  img?: string;
  svgX: number;
  svgY: number;
  isCenter?: boolean;
  size: number;
  iconColor: string;
  bg: string;
  ring: string;
  glow: string;
}

const W = 560, H = 560, CX = 280, CY = 280;

// Inner ring r=120 at 270°, 30°, 150° — Outer ring r=195 at 300°, 60°, 180°
const AGENTS: AgentNode[] = [
  {
    id: "orchestrator", label: "Orchestrator", isCenter: true,
    desc: "Coordinates all specialized agents, routes tasks, and manages the full execution flow of your digital self.",
    icon: Network, img: "/memoji/orchestrator.jpg", svgX: CX, svgY: CY, size: 88,
    iconColor: "#fff",
    bg: "linear-gradient(135deg,#4F46E5 0%,#7C3AED 100%)",
    ring: "#A78BFA", glow: "rgba(124,58,237,.7)",
  },
  /* ── inner ring ──────────────────────────────────────────── */
  {
    id: "memory", label: "Memory",
    desc: "Manages all four memory layers — working, episodic, semantic, and procedural — so your avatar always has the right context at the right moment.",
    icon: Brain, img: "/memoji/memory.jpg", svgX: CX, svgY: CY - 120, size: 68,
    iconColor: "#B45309",
    bg: "linear-gradient(135deg,#FFFDF0 0%,#FEF3C7 100%)",
    ring: "#F59E0B", glow: "rgba(245,158,11,.45)",
  },
  {
    id: "code", label: "Coder",
    desc: "Writes, reviews and refactors code autonomously using your learned coding patterns and style preferences.",
    icon: Code2, img: "/memoji/coder.jpg", svgX: CX + 104, svgY: CY + 60, size: 68,
    iconColor: "#1D4ED8",
    bg: "linear-gradient(135deg,#EFF6FF 0%,#DBEAFE 100%)",
    ring: "#3B82F6", glow: "rgba(59,130,246,.45)",
  },
  {
    id: "planning", label: "Planner",
    desc: "Decomposes complex goals into observable, executable task chains and tracks progress toward completion.",
    icon: ListTree, img: "/memoji/planner.jpg", svgX: CX - 104, svgY: CY + 60, size: 68,
    iconColor: "#6D28D9",
    bg: "linear-gradient(135deg,#F5F3FF 0%,#EDE9FE 100%)",
    ring: "#8B5CF6", glow: "rgba(139,92,246,.45)",
  },
  /* ── outer ring ──────────────────────────────────────────── */
  {
    id: "research", label: "Researcher",
    desc: "Performs web search, document retrieval, and real-time fact-checking to ground your avatar in current knowledge.",
    icon: Search, img: "/memoji/researcher.jpg", svgX: CX + 98, svgY: CY - 169, size: 62,
    iconColor: "#B91C1C",
    bg: "linear-gradient(135deg,#FEF2F2 0%,#FEE2E2 100%)",
    ring: "#EF4444", glow: "rgba(239,68,68,.4)",
  },
  {
    id: "avatar", label: "Avatar",
    desc: "Controls your living 3D presence — visual traits, embodied expression, and continuous aesthetic evolution.",
    icon: Sparkles, svgX: CX + 98, svgY: CY + 169, size: 62,
    iconColor: "#0E7490",
    bg: "linear-gradient(135deg,#ECFEFF 0%,#CFFAFE 100%)",
    ring: "#06B6D4", glow: "rgba(6,182,212,.4)",
  },
  {
    id: "learning", label: "Learner",
    desc: "Observes, learns, and internalizes how you work — growing more capable and more like you with every interaction.",
    icon: BookOpen, svgX: CX - 195, svgY: CY, size: 62,
    iconColor: "#9D174D",
    bg: "linear-gradient(135deg,#FDF2F8 0%,#FCE7F3 100%)",
    ring: "#EC4899", glow: "rgba(236,72,153,.4)",
  },
];

// Decorative floating dots between the rings (mirroring image 2/3 accent dots)
const DOTS = [
  { cx: 362, cy: 128, r: 5,   c: "#8B5CF6" },
  { cx: 196, cy: 115, r: 3.5, c: "#F97316" },
  { cx: 435, cy: 264, r: 5.5, c: "#8B5CF6" },
  { cx: 98,  cy: 194, r: 3.5, c: "#F97316" },
  { cx: 332, cy: 404, r: 4.5, c: "#6366F1" },
  { cx: 220, cy: 420, r: 3.5, c: "#F97316" },
  { cx: 462, cy: 370, r: 4,   c: "#8B5CF6" },
  { cx: 88,  cy: 363, r: 3,   c: "#F59E0B" },
];

const STATS = [
  { v: "5–8",  l: "Parallel Agents" },
  { v: "<1s",  l: "Response Time"   },
  { v: "100%", l: "Human Control"   },
];

export function AgentNetworkSection() {
  const [active, setActive] = useState<AgentNode | null>(null);
  const netRef = useRef<HTMLDivElement>(null);
  const inView = useInView(netRef, { once: true, margin: "-80px" });

  return (
    <section id="agents" className="section-glass py-24 md:py-32 section-flow" aria-labelledby="agents-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* ── Text column ─────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
          >
            <SectionLabel>Multi-Agent Architecture</SectionLabel>
            <h2 id="agents-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight section-heading mb-6">
              Not One Agent.<br /><GradientText>An Orchestra.</GradientText>
            </h2>
            <p className="section-body text-lg leading-relaxed mb-8">
              EXOCORTEX deploys a coordinated swarm of specialized agents — each an expert in one domain, all working in parallel under a single orchestrator that is uniquely yours.
            </p>

            {/* Agent info card — updates on hover */}
            <div className="min-h-[88px] mb-8">
              {active ? (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="glass rounded-xl p-4 border"
                  style={{ borderColor: active.ring + "50" }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <active.icon size={14} style={{ color: active.ring }} />
                    <p className="text-sm font-semibold" style={{ color: active.ring }}>{active.label} Agent</p>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">{active.desc}</p>
                </motion.div>
              ) : (
                <div className="glass rounded-xl p-4 border border-white/20">
                  <p className="text-text-muted text-sm">Hover any agent to explore its capabilities</p>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              {STATS.map((m) => (
                <div key={m.l} className="glass-card rounded-xl p-3 text-center">
                  <p className="font-mono text-xl font-bold text-gradient">{m.v}</p>
                  <p className="text-text-secondary text-[10px] mt-0.5 uppercase tracking-wider leading-tight">{m.l}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Avatar network diagram ───────────────────────────────── */}
          <div ref={netRef} className="relative w-full max-w-[560px] mx-auto aspect-square">

            {/* SVG layer: orbital rings + lines + floating dots */}
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
              <defs>
                <filter id="dotBloom">
                  <feGaussianBlur stdDeviation="3.5" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <radialGradient id="netCenter" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(124,58,237,0.18)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>

              {/* Ambient center glow */}
              <circle cx={CX} cy={CY} r={200} fill="url(#netCenter)" />

              {/* Outermost subtle ring */}
              <circle cx={CX} cy={CY} r={252} fill="none"
                stroke="rgba(99,102,241,0.12)" strokeWidth={1} strokeDasharray="3 16" />

              {/* Inner orbital ring — blue dashes travelling clockwise */}
              <motion.circle cx={CX} cy={CY} r={120}
                fill="none" stroke="#5B6EF5" strokeWidth={1.5}
                strokeDasharray="7 10" opacity={0.6}
                animate={{ strokeDashoffset: [0, -68] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />

              {/* Outer orbital ring — orange dashes travelling counter-clockwise */}
              <motion.circle cx={CX} cy={CY} r={195}
                fill="none" stroke="#FF8C42" strokeWidth={1.5}
                strokeDasharray="7 10" opacity={0.45}
                animate={{ strokeDashoffset: [0, 68] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />

              {/* Radial connection lines */}
              {AGENTS.filter((a) => !a.isCenter).map((a, i) => (
                <motion.line key={a.id}
                  x1={CX} y1={CY} x2={a.svgX} y2={a.svgY}
                  stroke={a.ring} strokeWidth={1} strokeDasharray="5 7"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: inView ? (active?.id === a.id ? 0.6 : 0.2) : 0 }}
                  transition={{ duration: 0.4, delay: i * 0.07 + 0.25 }}
                />
              ))}

              {/* Animated pulse dots travelling along each connection line */}
              {inView && AGENTS.filter((a) => !a.isCenter).map((a, i) => (
                <motion.circle key={a.id + "_p"} r={2.5} fill={a.ring}
                  initial={{ cx: CX, cy: CY, opacity: 0 }}
                  animate={{
                    cx: [CX, a.svgX, CX],
                    cy: [CY, a.svgY, CY],
                    opacity: [0, 1, 0],
                  }}
                  transition={{ duration: 2.8, delay: i * 0.5, repeat: Infinity, ease: "easeInOut" }}
                />
              ))}

              {/* Floating accent dots */}
              {DOTS.map((d, i) => (
                <motion.circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill={d.c}
                  filter="url(#dotBloom)"
                  animate={{ cy: [d.cy - 7, d.cy + 7, d.cy - 7], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3.5 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.22 }}
                />
              ))}
            </svg>

            {/* Avatar nodes (HTML over SVG) */}
            {AGENTS.map((agent, idx) => {
              const Icon = agent.icon;
              const lPct = (agent.svgX / W) * 100;
              const tPct = (agent.svgY / H) * 100;
              const sizePct = (agent.size / W) * 100;
              const isActive = active?.id === agent.id;

              return (
                <motion.div key={agent.id}
                  className="absolute cursor-pointer"
                  style={{
                    left: `${lPct}%`, top: `${tPct}%`,
                    width: `${sizePct}%`, aspectRatio: "1 / 1",
                    transform: "translate(-50%, -50%)",
                    zIndex: agent.isCenter ? 10 : 5,
                  }}
                  onMouseEnter={() => !agent.isCenter && setActive(agent)}
                  onMouseLeave={() => setActive(null)}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: inView ? 1 : 0, opacity: inView ? 1 : 0 }}
                  transition={{
                    duration: 0.45,
                    delay: agent.isCenter ? 0.05 : idx * 0.09 + 0.18,
                    type: "spring", stiffness: 240,
                  }}
                  whileHover={{ scale: agent.isCenter ? 1.06 : 1.18 }}
                >
                  {/* Outer glow ring */}
                  <div className="absolute inset-0 rounded-full transition-opacity duration-300"
                    style={{ boxShadow: `0 0 ${agent.isCenter ? 36 : 22}px ${agent.glow}`, opacity: isActive || agent.isCenter ? 1 : 0.35 }} />

                  {/* Colored gradient ring border */}
                  <div className="absolute inset-0 rounded-full p-[2.5px]"
                    style={{ background: `linear-gradient(135deg,${agent.ring},${agent.ring}60)` }}>
                    {/* Inner avatar circle — real memoji if available, else icon */}
                    <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center"
                      style={{ background: agent.bg }}>
                      {agent.img ? (
                        <Image
                          src={agent.img}
                          alt={agent.label}
                          fill
                          className="object-cover object-top rounded-full"
                          sizes="10vw"
                        />
                      ) : (
                        <Icon
                          className="w-[38%] h-[38%]"
                          color={agent.iconColor}
                          strokeWidth={agent.isCenter ? 2 : 1.75}
                        />
                      )}
                    </div>
                  </div>

                  {/* Role label */}
                  <p className="absolute top-[108%] left-1/2 -translate-x-1/2 text-[clamp(8px,1.4vw,11px)] font-semibold whitespace-nowrap tracking-wide"
                    style={{ color: agent.ring }}>
                    {agent.label}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
