/**
 * Footer — navy dark, brand + famous slogan + bottom bar
 */

import Link from "next/link";
import { Github, Twitter } from "lucide-react";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="dark-section">
      <div className="container-main py-16">

        {/* Top row: brand left, socials right */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-14">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--orange)" }} />
            <span className="font-sans font-bold text-lg text-white">{SITE.name}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              aria-label="GitHub"
              className="transition-opacity hover:opacity-80"
              style={{ color: "rgba(255,255,255,0.40)" }}
            >
              <Github size={18} />
            </a>
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="transition-opacity hover:opacity-80"
              style={{ color: "rgba(255,255,255,0.40)" }}
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Slogan — same headline font/weight as section titles */}
        <div className="mb-14">
          <p
            style={{
              fontFamily:    "var(--font-dm-sans), system-ui, sans-serif",
              fontSize:      "clamp(2rem, 5vw, 4rem)",
              fontWeight:    700,
              lineHeight:    1.05,
              letterSpacing: "-0.025em",
              color:         "#fff",
            }}
          >
            Stay Hungry.{" "}
            <em
              style={{
                fontFamily: "var(--font-libre-baskerville), Georgia, serif",
                fontStyle:  "italic",
                color:      "var(--cream-blue)",
              }}
            >
              Stay Foolish.
            </em>
          </p>
          <p
            className="mt-3 text-sm"
            style={{ color: "rgba(255,255,255,0.35)" }}
          >
            — Steve Jobs, Stanford Commencement 2005
          </p>
        </div>

        <div className="divider" style={{ background: "rgba(255,255,255,0.10)" }} />

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.30)" }}>
            © 2026 OpenAvatar. All rights reserved. · Made by KAY
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-xs hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.30)" }}>
              Privacy
            </Link>
            <span style={{ color: "rgba(255,255,255,0.20)" }}>·</span>
            <Link href="#" className="text-xs hover:opacity-70 transition-opacity" style={{ color: "rgba(255,255,255,0.30)" }}>
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
