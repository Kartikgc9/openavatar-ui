import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#f8f6f3",
          dark: "#ede9e4",
          darker: "#e0dbd4",
        },
        orange: {
          DEFAULT: "#ff5900",
          dark: "#e04f00",
          light: "#ff7a33",
          pale: "#fff0e8",
        },
        navy: {
          DEFAULT: "#001666",
          light: "#1a2e6b",
          dark: "#000d44",
          muted: "#2a3f8a",
        },
        charcoal: {
          DEFAULT: "#2a3132",
          light: "#3e4d4f",
          muted: "#5f6566",
        },
        "cream-blue": "#cadcfc",
        stone: {
          border: "#ccc9c4",
          divider: "#e5e0da",
          medium: "#5f6566",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-libre-baskerville)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      fontSize: {
        display: [
          "clamp(3.2rem, 9vw, 7.5rem)",
          { lineHeight: "0.95", letterSpacing: "-0.035em" },
        ],
        headline: [
          "clamp(2rem, 5vw, 4rem)",
          { lineHeight: "1.05", letterSpacing: "-0.025em" },
        ],
        title: [
          "clamp(1.4rem, 3vw, 2.2rem)",
          { lineHeight: "1.2", letterSpacing: "-0.015em" },
        ],
        label: [
          "0.75rem",
          { lineHeight: "1", letterSpacing: "0.1em" },
        ],
      },
      borderRadius: {
        pill: "32px",
        "pill-sm": "20px",
        "4xl": "32px",
        "5xl": "40px",
      },
      maxWidth: {
        container: "1200px",
        prose: "680px",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        section: "8rem",
        "section-sm": "5rem",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1deg)" },
          "50%": { transform: "translateY(-10px) rotate(1deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        float: "float 7s ease-in-out infinite",
        "float-slow": "floatSlow 9s ease-in-out infinite",
        marquee: "marquee 35s linear infinite",
        "slide-in": "slideIn 0.5s ease forwards",
        "scale-in": "scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        pulse: "pulse 2.5s ease-in-out infinite",
      },
      boxShadow: {
        card: "0 1px 3px rgba(42,49,50,0.06), 0 4px 16px rgba(42,49,50,0.06)",
        "card-hover": "0 4px 8px rgba(42,49,50,0.08), 0 16px 40px rgba(42,49,50,0.12)",
        orange: "0 4px 24px rgba(255,89,0,0.30)",
        "orange-lg": "0 8px 40px rgba(255,89,0,0.40)",
        navy: "0 8px 40px rgba(0,22,102,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
