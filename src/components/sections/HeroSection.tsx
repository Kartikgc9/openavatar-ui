"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const NOTION_FORM = "https://five-platypus-4f3.notion.site/318a03bdbf8f80a29150f7a5b7c80740?pvs=105";

const PROOF_AVATARS = [
  { src: "/memjo/orchestrator.jpg", name: "Orchestrator" },
  { src: "/memjo/coder.jpg",        name: "Coder"        },
  { src: "/memjo/researcher.jpg",   name: "Researcher"   },
  { src: "/memjo/analyst.jpg",      name: "Analyst"      },
  { src: "/memjo/planner.jpg",      name: "Planner"      },
];

const STATS = [
  { v: "500+",   l: "Builders"    },
  { v: "4-Tier", l: "Memory"      },
  { v: "10",     l: "Agent Types" },
  { v: "<1s",    l: "Response"    },
];

const MEMORY_LAYERS = ["Working", "Episodic", "Semantic", "Procedural"];
const MEMORY_COLORS = ["var(--orange)", "var(--navy)", "var(--cream-blue)", "var(--charcoal-light)"];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.05 },
    );
    els.forEach((el) => observer.observe(el));
    // Trigger immediately for hero elements
    setTimeout(() => {
      els.forEach((el) => el.classList.add("visible"));
    }, 100);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: "var(--cream)", paddingTop: "5rem" }}
      aria-label="Hero"
    >
      <div className="container-main pt-12 pb-0">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-8">

          {/* ── Left: text block ── */}
          <div className="flex-1 max-w-[580px]">

            {/* Announce badge */}
            <div className="reveal mb-6">
              <div className="hero-badge">
                <span className="hero-dot" />
                Agentic Infrastructure — Bring Your Own LLM
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-display reveal reveal-delay-1 mb-6">
              AI Agents That{" "}
              <em className="text-serif-italic not-italic" style={{ color: "var(--orange)" }}>Learn,</em>
              <br />
              Evolve &amp;{" "}
              <span style={{ color: "var(--navy)" }}>Remember.</span>
            </h1>

            {/* Sub-copy */}
            <p
              className="reveal reveal-delay-2 text-lg leading-relaxed mb-8"
              style={{ color: "var(--muted)", maxWidth: "480px" }}
            >
              Provision specialized AI agents with 4-tier memory, gamified
              progression, and embodied 3D avatars. Connect your own LLM —
              we never touch your data.
            </p>

            {/* CTAs */}
            <div className="reveal reveal-delay-3 flex items-center gap-4 flex-wrap mb-10">
              <a href={NOTION_FORM} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                Provision Your First Agent →
              </a>
              <a href="#features" className="btn btn-outline btn-lg">
                See How It Works
              </a>
            </div>

            {/* Social proof row */}
            <div className="reveal reveal-delay-4 flex items-center gap-3">
              <div className="flex -space-x-2">
                {PROOF_AVATARS.map((a, i) => (
                  <div
                    key={a.name}
                    className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0"
                    style={{
                      border: "2px solid var(--cream)",
                      zIndex: PROOF_AVATARS.length - i,
                    }}
                  >
                    <Image
                      src={a.src}
                      alt={a.name}
                      width={32}
                      height={32}
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium" style={{ color: "var(--muted)" }}>
                500+ builders in early access
              </span>
            </div>
          </div>

          {/* ── Right: visual mock ── */}
          <div className="flex-1 flex justify-center lg:justify-end w-full max-w-[480px] lg:max-w-none">
            <div className="relative w-full max-w-[420px]" style={{ height: "460px", position: "relative" }}>

              {/* Floating agent images */}
              <div
                className="absolute top-0 left-6 w-28 h-28 rounded-2xl overflow-hidden float-anim shadow-lg"
                style={{ zIndex: 4 }}
              >
                <Image
                  src="/memjo/coder.jpg"
                  alt="Coder Agent"
                  width={112}
                  height={112}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>

              <div
                className="absolute top-28 left-0 w-20 h-20 rounded-2xl overflow-hidden float-anim-slow shadow-lg"
                style={{ zIndex: 4, animationDelay: "2s" }}
              >
                <Image
                  src="/memjo/researcher.jpg"
                  alt="Researcher Agent"
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>

              <div
                className="absolute top-6 left-36 w-24 h-24 rounded-2xl overflow-hidden float-anim shadow-lg"
                style={{ zIndex: 4, animationDelay: "1s" }}
              >
                <Image
                  src="/memjo/analyst.jpg"
                  alt="Analyst Agent"
                  width={96}
                  height={96}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Agent info card */}
              <div
                className="absolute bottom-8 right-0 w-[260px] card p-4"
                style={{ zIndex: 5 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0">
                    <Image
                      src="/memjo/orchestrator.jpg"
                      alt="Orchestrator"
                      width={44}
                      height={44}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "var(--charcoal)" }}>
                      Orchestrator
                    </p>
                    <p className="text-xs" style={{ color: "var(--muted)" }}>
                      Level 12 · 2,400 XP
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs" style={{ color: "var(--muted)" }}>XP to next level</span>
                  <span className="text-xs font-bold" style={{ color: "var(--orange)" }}>87%</span>
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: "var(--cream-dark)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: "87%", background: "var(--orange)" }}
                  />
                </div>
              </div>

              {/* Memory layers card */}
              <div
                className="absolute top-20 right-4 w-[190px] card p-3"
                style={{ zIndex: 5 }}
              >
                <p className="text-label mb-2" style={{ color: "var(--muted)", fontSize: "0.65rem" }}>
                  Memory Layers Active
                </p>
                {MEMORY_LAYERS.map((m, i) => (
                  <div key={m} className="flex items-center gap-2 mb-1.5">
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: MEMORY_COLORS[i] }}
                    />
                    <span className="text-xs" style={{ color: "var(--charcoal-light)" }}>{m}</span>
                  </div>
                ))}
              </div>

              {/* DevOps badge floating */}
              <div
                className="absolute bottom-24 left-4 w-16 h-16 rounded-2xl overflow-hidden float-anim shadow-md"
                style={{ zIndex: 4, animationDelay: "3s" }}
              >
                <Image
                  src="/memjo/devops.jpg"
                  alt="DevOps Agent"
                  width={64}
                  height={64}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="stat-strip mt-12 reveal">
          {STATS.map((s, i, arr) => (
            <div
              key={s.l}
              className="stat-item"
              style={i === arr.length - 1 ? { borderRight: "none" } : {}}
            >
              <div className="stat-val">{s.v}</div>
              <div className="stat-lbl">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Fade to white */}
      <div
        className="h-16 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, var(--cream) 0%, #fff 100%)" }}
      />
    </section>
  );
}
