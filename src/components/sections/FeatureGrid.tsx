"use client";

import { useEffect, useRef } from "react";
import { Zap, Network, Layers, Trophy, Box, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon:        LucideIcon;
  title:       string;
  description: string;
  tag:         string;
}

const FEATURES: Feature[] = [
  {
    icon: Zap,
    title: "Behavioral Learning",
    description:
      "Observes and clones your workflows, decision-making, and communication style. The more you use it, the more it thinks like you.",
    tag: "Core",
  },
  {
    icon: Network,
    title: "Multi-Agent Orchestration",
    description:
      "Multiple specialized agents work in parallel — each an expert in one domain, all coordinated by your personal orchestrator.",
    tag: "Architecture",
  },
  {
    icon: Layers,
    title: "4-Tier Memory System",
    description:
      "Working, episodic, semantic, and procedural memory layers. Your agent never forgets what matters and always retrieves context fast.",
    tag: "Memory",
  },
  {
    icon: Trophy,
    title: "Gamified Evolution",
    description:
      "Your agent gains XP, levels up, and unlocks abilities as it learns from you. Progression earned through real use, not configuration.",
    tag: "Growth",
  },
  {
    icon: Box,
    title: "3D Embodied Presence",
    description:
      "A living, animated avatar represents your agent. Visual traits evolve with learning — looks different at level 10 than level 1.",
    tag: "Avatar",
  },
  {
    icon: Shield,
    title: "Human-in-the-Loop",
    description:
      "All autonomous actions run through explicit approval gates. You control what your agent learns, does, and remembers — always.",
    tag: "Safety",
  },
];

export function FeatureGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.05 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--cream)" }}
    >
      <div className="container-main">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal section-label mb-4">Platform Capabilities</div>
          <h2 className="text-headline reveal reveal-delay-1">
            Everything Your Agent{" "}
            <em className="text-serif-italic not-italic" style={{ color: "var(--orange)" }}>
              Needs to Thrive
            </em>
          </h2>
          <p
            className="reveal reveal-delay-2 text-base mt-4 max-w-lg mx-auto"
            style={{ color: "var(--muted)" }}
          >
            Six interlocking capabilities. One seamlessly integrated platform.
          </p>
        </div>

        {/* Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            const delay = Math.min(i + 1, 6);
            return (
              <div
                key={f.title}
                className={`feature-tile reveal reveal-delay-${delay}`}
              >
                <div className="f-icon">
                  <Icon size={22} />
                </div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3
                    className="font-semibold text-base"
                    style={{ color: "var(--charcoal)" }}
                  >
                    {f.title}
                  </h3>
                  <span className="tag flex-shrink-0">{f.tag}</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
