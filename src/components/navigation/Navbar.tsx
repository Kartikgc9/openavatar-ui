"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";

const NOTION_FORM = "https://five-platypus-4f3.notion.site/318a03bdbf8f80a29150f7a5b7c80740?pvs=105";

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrolled;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [ids]);
  return active;
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled();
  const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
  const active = useActiveSection(sectionIds);

  return (
    <header className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="container-main">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--orange)" }} />
            <span className="font-sans font-bold text-base tracking-tight" style={{ color: "var(--charcoal)" }}>
              {SITE.name}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = active === id;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium rounded-full transition-all duration-200"
                  style={{
                    color:      isActive ? "var(--charcoal)" : "var(--muted)",
                    background: isActive ? "var(--cream-dark)" : "transparent",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center">
            <a href={NOTION_FORM} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Get started →
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors"
            style={{ color: "var(--charcoal)" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t" style={{ background: "var(--cream)", borderColor: "var(--border-divider)" }}>
          <div className="container-main py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-medium rounded-xl transition-colors"
                style={{ color: "var(--charcoal)" }}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t" style={{ borderColor: "var(--border-divider)" }}>
              <a
                href={NOTION_FORM}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm w-full justify-center"
                onClick={() => setMobileOpen(false)}
              >
                Get started →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
