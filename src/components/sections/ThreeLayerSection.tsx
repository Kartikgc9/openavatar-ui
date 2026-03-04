"use client";

import { motion } from "framer-motion";
import { Brain, Database, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GradientText } from "@/components/ui/GradientText";

const layers = [
  {
    step: "01",
    icon: Brain,
    iconColor: "text-accent-blue-400",
    ringColor: "rgba(59,130,246,0.12)",
    title: "Agent Core",
    body: "A coordinated swarm of specialized agents that reasons, plans, and executes tasks using your learned patterns — working in parallel, guided by a single orchestrator.",
  },
  {
    step: "02",
    icon: Database,
    iconColor: "text-accent-purple-400",
    ringColor: "rgba(124,58,237,0.12)",
    title: "4-Tier Memory",
    body: "Working, episodic, semantic, and procedural memory layers work together to give your avatar perfect recall — always retrieving the right context at the right moment.",
  },
  {
    step: "03",
    icon: Sparkles,
    iconColor: "text-accent-cyan-400",
    ringColor: "rgba(6,182,212,0.12)",
    title: "Living Avatar",
    body: "Your avatar has a persistent 3D form that evolves visually as it learns — gaining new traits, skills, and an ever-richer presence the longer you use it.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export function ThreeLayerSection() {
  return (
    <section id="platform" className="relative py-24 md:py-32 section-flow" aria-labelledby="three-layer-heading">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="text-center mb-16">
          <SectionLabel>How It Works</SectionLabel>
          <h2 id="three-layer-heading" className="font-heading text-3xl md:text-5xl font-bold tracking-tight section-heading">
            Three Layers.{" "}<GradientText>One Intelligence.</GradientText>
          </h2>
          <p className="section-body text-base md:text-lg mt-4 max-w-xl mx-auto">
            Every Open Avatar stacks three deeply integrated layers that work as one.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.title} custom={i}
              initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: "-80px" }} variants={cardVariants}
            >
              <Card hover className="p-8 h-full flex flex-col relative overflow-hidden">
                <span className="absolute top-5 right-5 font-mono text-xs font-bold text-text-muted/50 tracking-widest">
                  {layer.step}
                </span>

                <div className="relative w-14 h-14 flex items-center justify-center mb-6">
                  <div className="absolute inset-0 rounded-2xl" style={{ background: layer.ringColor }} />
                  <layer.icon size={28} className={`relative ${layer.iconColor}`} />
                </div>

                <h3 className="font-heading text-xl font-semibold text-text-primary mb-3">{layer.title}</h3>
                <p className="text-text-secondary leading-relaxed text-sm">{layer.body}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
