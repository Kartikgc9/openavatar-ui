"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GradientText } from "@/components/ui/GradientText";

const tiers = [
  {
    name: "Working Memory",    store: "Instant Cache",   desc: "Real-time context window",  latency: "< 1ms",
    color: "#22D3EE", border: "border-l-accent-cyan-400",
  },
  {
    name: "Episodic Memory",   store: "Event Timeline",  desc: "Timestamped interactions",  latency: "< 10ms",
    color: "#60A5FA", border: "border-l-accent-blue-400",
  },
  {
    name: "Semantic Memory",   store: "Knowledge Graph", desc: "Concept & vector search",   latency: "< 50ms",
    color: "#A78BFA", border: "border-l-accent-purple-400",
  },
  {
    name: "Procedural Memory", store: "Skills Store",    desc: "Learned patterns & habits", latency: "< 50ms",
    color: "#94A3B8", border: "border-l-slate-400",
  },
] as const;

function MemoryDiagram() {
  const [hovered, setHovered] = useState<number | null>(null);
  const barH = 60, gap = 8;
  const total = tiers.length * barH + (tiers.length - 1) * gap;

  return (
    <svg viewBox={`0 0 320 ${total}`} className="w-full max-w-sm mx-auto" aria-label="Memory tier diagram">
      {tiers.map((tier, i) => {
        const y = i * (barH + gap);
        const isHov = hovered === i;
        return (
          <g key={tier.name} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ cursor: "pointer" }}>
            <rect x={0} y={y} width={320} height={barH} rx={10}
              fill={isHov ? "rgba(255,255,255,0.96)" : "rgba(255,255,255,0.84)"}
              stroke={isHov ? tier.color : "rgba(255,255,255,0.55)"} strokeWidth={isHov ? 1.5 : 1}
            />
            <rect x={0} y={y} width={5} height={barH} rx={2} fill={tier.color} />
            <text x={18} y={y + 26} fill="#0f172a" fontSize={13} fontWeight={700} fontFamily="Space Grotesk, sans-serif">{tier.name}</text>
            <text x={18} y={y + 44} fill="#64748b" fontSize={11} fontFamily="Inter, sans-serif">{tier.store} · {tier.desc}</text>
            <rect x={255} y={y + 14} width={52} height={22} rx={6} fill={`${tier.color}22`} />
            <text x={281} y={y + 29} fill={tier.color} fontSize={11} fontWeight={700} fontFamily="JetBrains Mono, monospace" textAnchor="middle">{tier.latency}</text>
          </g>
        );
      })}
      {tiers.slice(0, -1).map((tier, i) => {
        const dotY = i * (barH + gap) + barH + gap / 2;
        return (
          <motion.circle key={i} cx={260} cy={dotY} r={3} fill={tier.color} opacity={0.8}
            animate={{ cy: [dotY, dotY + barH + gap * 0.5, dotY], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.2, delay: i * 0.7, repeat: Infinity, ease: "easeInOut" as const }}
          />
        );
      })}
    </svg>
  );
}

export function MemoryVizSection() {
  return (
    <section id="memory" className="relative py-24 md:py-32 section-flow" aria-labelledby="memory-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const }}
          >
            <SectionLabel>Memory System</SectionLabel>
            <h2 id="memory-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight section-heading mb-6">
              Memory That Works Like a<br /><GradientText>Human Brain.</GradientText>
            </h2>
            <p className="section-body text-lg leading-relaxed mb-8">
              Four specialized memory layers, each optimized for a different type of recall. Your avatar always has the right context, retrieved at the right speed.
            </p>
            <div className="space-y-3">
              {tiers.map((tier, i) => (
                <motion.div key={tier.name}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" as const }}
                  className={`flex items-center gap-4 pl-4 border-l-2 ${tier.border} py-2.5 rounded-r-xl`}
                  style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}
                >
                  <div className="flex-1 min-w-0">
                    <span className="text-white font-semibold text-sm">{tier.name}</span>
                    <span className="text-white/55 text-xs ml-2">{tier.store}</span>
                  </div>
                  <span className="font-mono text-xs font-bold mr-3" style={{ color: tier.color }}>{tier.latency}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, ease: "easeOut" as const, delay: 0.15 }}
          >
            <div
              className="rounded-3xl p-6 md:p-8 shadow-2xl"
              style={{
                background: "rgba(255,255,255,0.14)",
                backdropFilter: "blur(24px) saturate(140%)",
                border: "1px solid rgba(255,255,255,0.25)",
                boxShadow: "0 8px 48px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.20)",
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <p className="font-heading text-base font-bold text-white">Memory Architecture</p>
                <div className="flex gap-1.5" aria-hidden="true">
                  {["#EF4444","#F59E0B","#22C55E"].map(c => (
                    <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                  ))}
                </div>
              </div>
              <MemoryDiagram />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
