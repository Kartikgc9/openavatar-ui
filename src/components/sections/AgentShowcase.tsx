"use client";

/**
 * AgentShowcase — 8 agent cards using memjo images
 * Grid layout, hover lift + orange border
 */

import Image from "next/image";
import { useEffect, useRef } from "react";

const NOTION_FORM = "https://five-platypus-4f3.notion.site/318a03bdbf8f80a29150f7a5b7c80740?pvs=105";

const AGENTS = [
  {
    src:  "/memjo/coder.jpg",
    name: "Coder",
    role: "Software Engineering",
    tag:  "Dev",
  },
  {
    src:  "/memjo/researcher.jpg",
    name: "Researcher",
    role: "Information Gathering",
    tag:  "Research",
  },
  {
    src:  "/memjo/analyst.jpg",
    name: "Data Analyst",
    role: "Data Analysis & Viz",
    tag:  "Research",
  },
  {
    src:  "/memjo/orchestrator.jpg",
    name: "Orchestrator",
    role: "Multi-Agent Coordination",
    tag:  "Core",
  },
  {
    src:  "/memjo/planner.jpg",
    name: "Planner",
    role: "Project & Task Planning",
    tag:  "Business",
  },
  {
    src:  "/memjo/memory.jpg",
    name: "Memory Mgr",
    role: "Knowledge Curation",
    tag:  "Core",
  },
  {
    src:  "/memjo/tutor.jpg",
    name: "Tutor",
    role: "Learning & Education",
    tag:  "Education",
  },
  {
    src:  "/memjo/devops.jpg",
    name: "DevOps",
    role: "Infrastructure & CI/CD",
    tag:  "Dev",
  },
];

const TAG_STYLES: Record<string, { bg: string; color: string }> = {
  Dev:       { bg: "var(--navy)",           color: "#fff"          },
  Research:  { bg: "var(--charcoal)",       color: "#fff"          },
  Core:      { bg: "var(--orange)",         color: "#fff"          },
  Business:  { bg: "var(--cream-blue)",     color: "var(--navy)"   },
  Education: { bg: "var(--cream-darker)",   color: "var(--charcoal)" },
};

export function AgentShowcase() {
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
    <section id="agents" ref={sectionRef} className="section-pad" style={{ background: "#fff" }}>
      <div className="container-main">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal section-label mb-4">Agent Catalog</div>
          <h2 className="text-headline reveal reveal-delay-1">
            Meet Your{" "}
            <em className="text-serif-italic not-italic" style={{ color: "var(--orange)" }}>
              Specialized
            </em>{" "}
            Agents
          </h2>
          <p
            className="reveal reveal-delay-2 text-base mt-4 max-w-lg mx-auto"
            style={{ color: "var(--muted)" }}
          >
            Each agent is pre-trained on its domain, connected to your memory
            system, and evolves through real use. All support bring-your-own-LLM.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {AGENTS.map((agent, i) => {
            const delay = Math.min(i + 1, 6);
            const tagStyle = TAG_STYLES[agent.tag] ?? { bg: "var(--charcoal)", color: "#fff" };
            return (
              <div
                key={agent.name}
                className={`agent-card reveal reveal-delay-${delay}`}
              >
                {/* Image */}
                <div className="img-wrap" style={{ height: "195px" }}>
                  <Image
                    src={agent.src}
                    alt={`${agent.name} AI Agent`}
                    width={300}
                    height={195}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "var(--charcoal)" }}
                    >
                      {agent.name}
                    </p>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{ background: tagStyle.bg, color: tagStyle.color }}
                    >
                      {agent.tag}
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>
                    {agent.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal">
          <a href={NOTION_FORM} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
            Provision an Agent →
          </a>
          <p className="text-sm mt-4" style={{ color: "var(--muted)" }}>
            All agents include memory, XP system, and BYOLLM support
          </p>
        </div>
      </div>
    </section>
  );
}
