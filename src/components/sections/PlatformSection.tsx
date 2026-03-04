"use client";

/**
 * PlatformSection — 3 core pillars on a navy dark background
 * Replaces ThreeLayerSection
 */

import { useEffect, useRef } from "react";
import { Database, Brain, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Pillar {
  icon:        LucideIcon;
  title:       string;
  description: string;
  items:       string[];
}

const PILLARS: Pillar[] = [
  {
    icon: Database,
    title: "4-Tier Memory",
    description:
      "Working memory in Redis, episodic memory in TimescaleDB, semantic memory in Qdrant vector store, and procedural memory in PostgreSQL. Complete cognitive architecture.",
    items: [
      "Redis working memory",
      "TimescaleDB episodic",
      "Qdrant semantic search",
      "PostgreSQL procedural",
    ],
  },
  {
    icon: Brain,
    title: "Behavioral Learning",
    description:
      "Your agent learns from every interaction through behavioral cloning, procedure mining, and chain-of-thought imitation. Fine-tuning with LoRA runs locally.",
    items: [
      "Behavioral cloning",
      "Procedure extraction",
      "Chain-of-thought imitation",
      "LoRA fine-tuning",
    ],
  },
  {
    icon: TrendingUp,
    title: "Gamified Evolution",
    description:
      "XP system with 50 skill nodes across 6 categories. Agents level up, unlock capabilities, and compete on leaderboards. Progression reflects real capability growth.",
    items: [
      "50 skill nodes",
      "6 skill categories",
      "Streak multipliers up to 3×",
      "Agent leaderboard",
    ],
  },
];

export function PlatformSection() {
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
      id="platform"
      ref={sectionRef}
      className="section-pad dark-section"
    >
      <div className="container-main">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal section-label section-label-dark mb-4">Under the Hood</div>
          <h2 className="text-headline text-white reveal reveal-delay-1">
            Production-Grade{" "}
            <em
              className="text-serif-italic not-italic"
              style={{ color: "var(--cream-blue)" }}
            >
              Agentic Infrastructure
            </em>
          </h2>
          <p
            className="reveal reveal-delay-2 text-base mt-4 max-w-lg mx-auto"
            style={{ color: "rgba(255,255,255,0.60)" }}
          >
            8 microservices, 6 specialized databases, full observability stack.
            Built on battle-tested open-source technologies.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className={`reveal reveal-delay-${i + 1} rounded-2xl p-8`}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.10)",
                }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: "rgba(202,220,252,0.15)" }}
                >
                  <Icon size={22} style={{ color: "var(--cream-blue)" }} />
                </div>

                <h3 className="font-bold text-lg text-white mb-3">{p.title}</h3>
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "rgba(255,255,255,0.60)" }}
                >
                  {p.description}
                </p>

                <ul className="check-list dark">
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Bottom tech strip */}
        <div
          className="mt-14 pt-10 border-t text-center"
          style={{ borderColor: "rgba(255,255,255,0.10)" }}
        >
          <p
            className="text-label mb-6"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            Powered by open-source technologies
          </p>
          <div
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium"
            style={{ color: "rgba(255,255,255,0.50)" }}
          >
            {[
              "FastAPI", "PostgreSQL", "Redis", "TimescaleDB",
              "Qdrant", "Kafka", "Next.js", "Docker",
            ].map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
