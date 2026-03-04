"use client";

/**
 * TestimonialsSection — infinite marquee with white cards, cream background
 */

import Image from "next/image";
import { Star } from "lucide-react";
import { useEffect, useRef } from "react";

const TESTIMONIALS = [
  {
    name:   "Alex Chen",
    role:   "Senior Engineer @ Stripe",
    avatar: "/memjo/coder.jpg",
    quote:
      "Finally an AI that actually learns how I code — not just autocomplete, but real pattern recognition. It's like having a second brain that gets smarter every day.",
    stars: 5,
  },
  {
    name:   "Maya Patel",
    role:   "Product Lead @ Linear",
    avatar: "/memjo/memory.jpg",
    quote:
      "The memory system is insane. I mentioned a project direction 3 weeks ago and it referenced it unprompted in a perfectly relevant context. Nothing else does this.",
    stars: 5,
  },
  {
    name:   "Zoe Rivera",
    role:   "Research Scientist @ DeepMind",
    avatar: "/memjo/researcher.jpg",
    quote:
      "I've tried every AI tool. EXOCORTEX is fundamentally different — it evolves with you. The progression isn't gimmicky, it reflects real capability growth.",
    stars: 5,
  },
  {
    name:   "Leo Morgan",
    role:   "CTO @ Syndicate Labs",
    avatar: "/memjo/planner.jpg",
    quote:
      "Onboarded our whole team. Handles tasks I didn't think were automatable while keeping us fully in control. Nothing else comes close.",
    stars: 5,
  },
  {
    name:   "Sam Kim",
    role:   "Indie Hacker",
    avatar: "/memjo/orchestrator.jpg",
    quote:
      "It's like having a co-founder who never forgets a conversation. My agent handles research, drafts docs, and flags when my plans conflict with earlier decisions.",
    stars: 5,
  },
];

// Duplicate for seamless infinite loop
const TICKER = [...TESTIMONIALS, ...TESTIMONIALS];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: n }).map((_, i) => (
        <Star
          key={i}
          size={12}
          fill="var(--orange)"
          style={{ color: "var(--orange)" }}
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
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
      ref={sectionRef}
      className="section-pad overflow-hidden"
      style={{ background: "#fff" }}
    >
      {/* Header */}
      <div className="container-main mb-12">
        <div className="text-center">
          <div className="reveal section-label mb-4">Early Access</div>
          <h2 className="text-headline reveal reveal-delay-1">
            Loved By Builders{" "}
            <em className="text-serif-italic not-italic" style={{ color: "var(--orange)" }}>
              Who Ship.
            </em>
          </h2>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-outer relative" style={{ position: "relative", overflow: "hidden" }}>
        {/* Fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #fff, transparent)" }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #fff, transparent)" }}
        />

        <div className="marquee-track py-4">
          {TICKER.map((t, i) => (
            <div
              key={i}
              className="w-[320px] flex-shrink-0 mx-3 card rounded-2xl p-5"
            >
              <Stars n={t.stars} />
              <p
                className="text-sm leading-relaxed mb-5 line-clamp-3"
                style={{ color: "var(--charcoal-light)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div
                className="flex items-center gap-3 pt-4"
                style={{ borderTop: "1px solid var(--border-divider)" }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    overflow: "hidden",
                    flexShrink: 0,
                    border: "2px solid var(--cream-dark)",
                  }}
                >
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={36}
                    height={36}
                    className="object-cover object-top w-full h-full"
                    style={{ display: "block" }}
                  />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold leading-tight"
                    style={{ color: "var(--charcoal)" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs leading-tight"
                    style={{ color: "var(--muted)" }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="container-main mt-12 reveal">
        <div className="flex flex-wrap items-center justify-center gap-12">
          {[
            { v: "500+", l: "Early access signups" },
            { v: "4.9",  l: "Average rating"       },
            { v: "12+",  l: "Countries"             },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <p
                className="font-black"
                style={{
                  fontSize: "2rem",
                  color: "var(--charcoal)",
                  letterSpacing: "-0.03em",
                }}
              >
                {s.v}
              </p>
              <p
                className="text-label mt-1"
                style={{ color: "var(--muted)", fontSize: "0.68rem" }}
              >
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
