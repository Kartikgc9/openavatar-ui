"use client";

/**
 * PricingSection — 3 plans, cream-dark background, navy featured card
 */

import { useEffect, useRef } from "react";

const NOTION_FORM = "https://five-platypus-4f3.notion.site/318a03bdbf8f80a29150f7a5b7c80740?pvs=105";

interface Plan {
  name:        string;
  price:       string;
  period:      string;
  description: string;
  highlight:   boolean;
  cta:         string;
  features:    string[];
}

const PLANS: Plan[] = [
  {
    name:        "Free",
    price:       "$0",
    period:      "/month",
    description: "Perfect for trying out EXOCORTEX.",
    highlight:   false,
    cta:         "Start for free",
    features: [
      "1 AI agent",
      "100 requests / day",
      "4-tier memory",
      "Community LLM support",
      "Basic gamification",
    ],
  },
  {
    name:        "Starter",
    price:       "$19",
    period:      "/month",
    description: "For individual builders who are serious.",
    highlight:   false,
    cta:         "Get started",
    features: [
      "5 AI agents",
      "10,000 requests / day",
      "Full 4-tier memory",
      "All LLM providers",
      "Full gamification + XP",
      "Memory export / import",
    ],
  },
  {
    name:        "Pro",
    price:       "$79",
    period:      "/month",
    description: "For teams building the future.",
    highlight:   true,
    cta:         "Go Pro →",
    features: [
      "20 AI agents",
      "100,000 requests / day",
      "Multi-agent orchestration",
      "Custom agent templates",
      "API key management",
      "Agent sharing + access control",
      "Priority support",
    ],
  },
];

export function PricingSection() {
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
      id="pricing"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "var(--cream-dark)" }}
    >
      <div className="container-main">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal section-label mb-4">Pricing</div>
          <h2 className="text-headline reveal reveal-delay-1">
            Simple,{" "}
            <em className="text-serif-italic not-italic" style={{ color: "var(--orange)" }}>
              Transparent
            </em>{" "}
            Pricing
          </h2>
          <p
            className="reveal reveal-delay-2 text-base mt-4 max-w-md mx-auto"
            style={{ color: "var(--muted)" }}
          >
            Start free, upgrade when you need more power.
            No hidden fees. Cancel anytime.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {PLANS.map((plan, i) => (
            <div
              key={plan.name}
              className={`pricing-card reveal reveal-delay-${i + 1}${plan.highlight ? " featured" : ""}`}
            >
              {/* Popular badge */}
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span
                    className="px-4 py-1.5 rounded-full text-white font-bold"
                    style={{
                      background: "var(--orange)",
                      fontSize: "0.68rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <p
                className="text-label mb-2"
                style={{ color: plan.highlight ? "rgba(255,255,255,0.55)" : "var(--muted)" }}
              >
                {plan.name}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-2">
                <span
                  className="font-black"
                  style={{
                    fontSize: "2.4rem",
                    letterSpacing: "-0.035em",
                    color: plan.highlight ? "#fff" : "var(--charcoal)",
                  }}
                >
                  {plan.price}
                </span>
                <span
                  className="text-sm"
                  style={{ color: plan.highlight ? "rgba(255,255,255,0.55)" : "var(--muted)" }}
                >
                  {plan.period}
                </span>
              </div>

              <p
                className="text-sm mb-6"
                style={{ color: plan.highlight ? "rgba(255,255,255,0.65)" : "var(--muted)" }}
              >
                {plan.description}
              </p>

              <div
                className="divider mb-6"
                style={plan.highlight ? { background: "rgba(255,255,255,0.12)" } : {}}
              />

              {/* Features */}
              <ul className={`check-list${plan.highlight ? " dark" : ""} mb-8`}>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={NOTION_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn w-full justify-center ${
                  plan.highlight ? "btn-white" : "btn-navy"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Enterprise note */}
        <p
          className="text-center text-sm mt-10 reveal"
          style={{ color: "var(--muted)" }}
        >
          Need 1000+ agents?{" "}
          <a
            href="mailto:enterprise@exocortex.ai"
            className="font-semibold transition-opacity hover:opacity-70"
            style={{ color: "var(--charcoal)" }}
          >
            Talk to us about Enterprise →
          </a>
        </p>
      </div>
    </section>
  );
}
