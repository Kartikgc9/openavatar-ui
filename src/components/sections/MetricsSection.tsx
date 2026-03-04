"use client";

import { motion } from "framer-motion"; // used for stagger wrappers
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GradientText } from "@/components/ui/GradientText";
import { useCountUp } from "@/hooks/useCountUp";

interface MetricProps { prefix: string; target: number; suffix: string; label: string; sublabel: string; accent: string; }

function MetricCard({ prefix, target, suffix, label, sublabel, accent }: MetricProps) {
  const { count, ref } = useCountUp(target, 1400);
  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center p-6 rounded-2xl transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02]"
      style={{
        background: "rgba(255,255,255,0.86)",
        backdropFilter: "blur(20px) saturate(160%)",
        border: "1px solid rgba(255,255,255,0.60)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
      }}
    >
      <p className="font-mono text-3xl md:text-4xl font-bold mb-2 text-gradient">
        {prefix}{count}{suffix}
      </p>
      <p className="text-text-primary text-sm font-semibold mb-1">{label}</p>
      <div className="w-8 h-0.5 rounded-full mb-1" style={{ background: accent }} />
      <p className="text-text-muted text-[10px] uppercase tracking-widest">{sublabel}</p>
    </div>
  );
}

const metrics: MetricProps[] = [
  { prefix: "<", target: 100, suffix: "ms", label: "Response Time",    sublabel: "typical latency",    accent: "#3B82F6" },
  { prefix: "<", target: 1,   suffix: "s",  label: "Agent Startup",    sublabel: "first reply",        accent: "#7C3AED" },
  { prefix: "<", target: 500, suffix: "ms", label: "Memory Recall",    sublabel: "across all layers",  accent: "#06B6D4" },
  { prefix: "<", target: 50,  suffix: "ms", label: "Data Retrieval",   sublabel: "instant lookup",     accent: "#F59E0B" },
  { prefix: "<", target: 100, suffix: "ms", label: "Live Updates",     sublabel: "real-time stream",   accent: "#EC4899" },
];

export function MetricsSection() {
  return (
    <section className="relative py-24 md:py-32 section-flow" aria-labelledby="metrics-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="text-center mb-16">
          <SectionLabel>Performance</SectionLabel>
          <h2 id="metrics-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight section-heading">
            Built for Speed. <GradientText>Designed for Trust.</GradientText>
          </h2>
          <p className="section-body text-base mt-4 max-w-lg mx-auto">
            Every number is a hard target, not a marketing claim. Speed and reliability aren&apos;t optional.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
            >
              <MetricCard {...m} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
