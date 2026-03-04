"use client";

/**
 * GamificationSection — avatar XP/level progression + skill tree
 */

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GradientText } from "@/components/ui/GradientText";
import { Card } from "@/components/ui/Card";
import { Zap, Lock, CheckCircle2 } from "lucide-react";

// Nodes repositioned with more vertical spacing; labels will render BELOW each circle
const NODES = [
  { id: "foundation", x: 160, y: 220, label: "Foundation",   line2: "",         unlocked: true  },
  { id: "reasoning",  x: 60,  y: 130, label: "Reasoning",    line2: "",         unlocked: true  },
  { id: "memory",     x: 160, y: 130, label: "Memory",       line2: "",         unlocked: true  },
  { id: "execution",  x: 260, y: 130, label: "Execution",    line2: "",         unlocked: false },
  { id: "adv1",       x: 60,  y: 42,  label: "Chain of",     line2: "Thought",  unlocked: true  },
  { id: "adv2",       x: 160, y: 42,  label: "Recall",       line2: "",         unlocked: false },
  { id: "adv3",       x: 260, y: 42,  label: "Autonomy",     line2: "",         unlocked: false },
] as const;

const EDGES = [
  ["foundation","reasoning"], ["foundation","memory"], ["foundation","execution"],
  ["reasoning","adv1"], ["memory","adv2"], ["execution","adv3"],
] as const;

const SKILLS = [
  { label: "Chain-of-thought reasoning", done: true  },
  { label: "Episodic recall",            done: true  },
  { label: "Parallel reasoning",         done: true  },
  { label: "Autonomous task chains",     done: false },
];

const NODE_R = 18; // circle radius

function SkillTree() {
  return (
    <div
      className="rounded-3xl p-6 shadow-2xl"
      style={{
        background: "rgba(255,255,255,0.14)",
        backdropFilter: "blur(24px) saturate(140%)",
        border: "1px solid rgba(255,255,255,0.25)",
        boxShadow: "0 8px 48px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.20)",
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <p className="font-heading text-base font-bold text-white">Skill Tree</p>
        <div className="flex gap-1.5" aria-hidden="true">
          {["#EF4444","#F59E0B","#22C55E"].map(c => (
            <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
          ))}
        </div>
      </div>

      {/*
        viewBox: 320 wide × 300 tall (extra height for labels below bottom row)
        Labels are rendered BELOW each circle, never inside
      */}
      <svg viewBox="0 0 320 300" className="w-full max-w-sm mx-auto" aria-label="Skill tree">
        <defs>
          <filter id="nodeGlow">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        {EDGES.map(([a, b]) => {
          const from = NODES.find((n) => n.id === a)!;
          const to   = NODES.find((n) => n.id === b)!;
          const bothUnlocked = from.unlocked && to.unlocked;
          return (
            <motion.line key={`${a}-${b}`}
              x1={from.x} y1={from.y} x2={to.x} y2={to.y}
              stroke={bothUnlocked ? "#3B82F6" : "rgba(255,255,255,0.20)"}
              strokeWidth={bothUnlocked ? 1.5 : 1}
              strokeDasharray={to.unlocked ? "none" : "4 4"}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          );
        })}

        {/* Nodes — circles only, NO text inside */}
        {NODES.map((node) => (
          <g key={node.id}>
            {/* Glow halo for unlocked nodes */}
            {node.unlocked && (
              <circle cx={node.x} cy={node.y} r={NODE_R + 7}
                fill="rgba(59,130,246,0.15)" filter="url(#nodeGlow)" />
            )}

            {/* Main circle */}
            <circle cx={node.x} cy={node.y} r={NODE_R}
              fill={node.unlocked ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.10)"}
              stroke={node.unlocked ? "#3B82F6" : "rgba(255,255,255,0.22)"}
              strokeWidth={node.unlocked ? 2 : 1}
              strokeDasharray={node.unlocked ? "none" : "3 3"}
            />

            {/* Small lock indicator for locked nodes */}
            {!node.unlocked && (
              <text x={node.x} y={node.y + 4} textAnchor="middle"
                fill="rgba(255,255,255,0.35)" fontSize={10} fontFamily="Inter, sans-serif">
                🔒
              </text>
            )}

            {/* Label BELOW the circle — never inside */}
            <text x={node.x} y={node.y + NODE_R + 13}
              textAnchor="middle"
              fill={node.unlocked ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.35)"}
              fontSize={8.5}
              fontWeight={node.unlocked ? 700 : 400}
              fontFamily="Space Grotesk, sans-serif"
            >
              {node.label}
            </text>
            {/* Second line of label if needed */}
            {node.line2 !== "" && (
              <text x={node.x} y={node.y + NODE_R + 23}
                textAnchor="middle"
                fill={node.unlocked ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.35)"}
                fontSize={8.5}
                fontWeight={node.unlocked ? 700 : 400}
                fontFamily="Space Grotesk, sans-serif"
              >
                {node.line2}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function GamificationSection() {
  return (
    <section id="avatars" className="relative py-24 md:py-32 section-flow" aria-labelledby="gamification-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="text-center mb-16">
          <SectionLabel>Evolution System</SectionLabel>
          <h2 id="gamification-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight section-heading">
            Your Avatar Grows. Levels Up.<br />
            <GradientText>Becomes More You.</GradientText>
          </h2>
          <p className="section-body text-base md:text-lg mt-4 max-w-xl mx-auto">
            Every interaction earns XP. Every milestone unlocks a new capability. Your EXOCORTEX literally gets smarter with use.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Skill tree */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }}>
            <SkillTree />
          </motion.div>

          {/* Right: Level card */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }}>
            <Card className="p-7 border border-[rgba(96,165,250,0.15)]">

              {/* Avatar header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-accent-purple-400 flex-shrink-0">
                  <Image src="/memoji/orchestrator.jpg" alt="Avatar" fill className="object-cover object-top" sizes="56px" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-heading font-bold text-text-primary text-lg">Alex</p>
                    <span className="font-mono text-xs text-white px-2 py-0.5 rounded-full bg-accent-purple-500">LVL 7</span>
                  </div>
                  <p className="font-mono text-xs text-accent-cyan-400 tracking-widest">Master Coordinator</p>
                </div>
                <Zap size={20} className="ml-auto text-amber-400" />
              </div>

              {/* XP bar */}
              <div className="mb-6">
                <div className="flex justify-between text-xs text-text-muted mb-2">
                  <span>XP Progress to Level 8</span>
                  <span className="font-mono text-accent-blue-400 font-bold">73%</span>
                </div>
                <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-accent-blue-500 to-accent-purple-500 relative"
                    initial={{ width: "0%" }} whileInView={{ width: "73%" }}
                    viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeOut" as const, delay: 0.3 }}
                  >
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2 border-accent-purple-400 shadow-md" />
                  </motion.div>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <p className="text-xs text-text-muted uppercase tracking-widest mb-3 font-bold">Capabilities</p>
                <div className="space-y-2">
                  {SKILLS.map((skill) => (
                    <div key={skill.label} className="flex items-center gap-2.5">
                      {skill.done ? (
                        <CheckCircle2 size={14} className="text-accent-blue-400 flex-shrink-0" />
                      ) : (
                        <Lock size={14} className="text-text-muted/50 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${skill.done ? "text-text-secondary" : "text-text-muted/60"}`}>
                        {skill.label}
                      </span>
                      {!skill.done && (
                        <span className="ml-auto text-[9px] font-bold uppercase tracking-widest text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-200">
                          Level 8
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Next milestone */}
              <div className="pt-5 border-t border-border-subtle flex items-center gap-3 rounded-xl p-3 bg-accent-blue-400/5">
                <div className="w-8 h-8 rounded-xl bg-accent-blue-400/10 flex items-center justify-center flex-shrink-0">
                  <Zap size={14} className="text-accent-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-text-primary">Next: Autonomous task chains</p>
                  <p className="text-[10px] text-text-muted">2,340 XP remaining</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
