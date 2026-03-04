"use client";

/**
 * CTASection — navy dark background, single waitlist CTA button
 */

import { useEffect, useRef } from "react";

const NOTION_FORM = "https://five-platypus-4f3.notion.site/318a03bdbf8f80a29150f7a5b7c80740?pvs=105";

const TRUST_BADGES = [
  "Privacy-first",
  "Human-in-the-loop",
  "Always in control",
  "BYOLLM",
];

export function CTASection() {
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
      id="early-access"
      ref={sectionRef}
      className="section-pad dark-section relative overflow-hidden"
    >
      {/* Subtle radial glow — decorative only, no images */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: [
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(255,89,0,0.08) 0%, transparent 60%)",
            "radial-gradient(ellipse 40% 40% at 80% 20%, rgba(202,220,252,0.06) 0%, transparent 60%)",
          ].join(", "),
        }}
      />

      <div className="container-main relative z-10">
        <div className="max-w-2xl mx-auto text-center">

          {/* Label */}
          <div className="reveal section-label section-label-dark mb-6 inline-flex">
            Early Access
          </div>

          {/* Headline */}
          <h2 className="text-headline text-white reveal reveal-delay-1 mb-6">
            Ready to Provision
            <br />
            <em
              className="text-serif-italic not-italic"
              style={{ color: "var(--cream-blue)" }}
            >
              Your First Agent?
            </em>
          </h2>

          {/* Sub-copy */}
          <p
            className="reveal reveal-delay-2 text-base md:text-lg leading-relaxed"
            style={{
              color:    "rgba(255,255,255,0.65)",
              maxWidth: "520px",
              margin:   "0 auto 2.5rem",
            }}
          >
            Join the waitlist. Be first to experience production-grade agentic
            infrastructure — agents that learn, evolve, and remember.
            Bring your own LLM.
          </p>

          {/* CTA button */}
          <div className="reveal reveal-delay-3 mb-4">
            <a
              href={NOTION_FORM}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ fontSize: "1.1rem", padding: "20px 64px" }}
            >
              Join Waitlist →
            </a>
          </div>

          <p
            className="reveal reveal-delay-3 text-xs mt-4"
            style={{ color: "rgba(255,255,255,0.30)" }}
          >
            No spam · Early access only · Unsubscribe anytime
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-10 reveal reveal-delay-4">
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-1.5 text-xs"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                <span style={{ color: "var(--cream-blue)" }}>✓</span>
                {badge}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
