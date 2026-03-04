"use client";

/**
 * MemojiGrid — interactive real-memoji avatar constellation
 *
 * 5 real memoji images arranged in orbital rings.
 * Clicking any character opens a Training Modal.
 */

import Image from "next/image";
import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, FileText, ChevronRight } from "lucide-react";

/* ── Character definitions ────────────────────────────────────────────── */
interface Character {
  id: string;
  name: string;
  role: string;
  tagline: string;
  img: string;
  accentColor: string;
  accentGlow: string;
  lPct: number;
  tPct: number;
  size: number;
  isCenter?: boolean;
  floatClass: string;
}

const CHARACTERS: Character[] = [
  {
    id: "alex",
    name: "Alex",
    role: "Orchestrator",
    tagline: "Your master coordinator — routes tasks, manages every agent, and keeps your digital self humming.",
    img: "/memoji/orchestrator.jpg",
    accentColor: "#7C3AED",
    accentGlow: "rgba(124,58,237,0.55)",
    lPct: 50, tPct: 50, size: 104, isCenter: true,
    floatClass: "memoji-float-0",
  },
  {
    id: "maya",
    name: "Maya",
    role: "Memory",
    tagline: "Manages all four memory layers so your avatar never forgets what matters most.",
    img: "/memoji/memory.jpg",
    accentColor: "#F59E0B",
    accentGlow: "rgba(245,158,11,0.55)",
    lPct: 50, tPct: 9.5, size: 76,
    floatClass: "memoji-float-1",
  },
  {
    id: "kai",
    name: "Kai",
    role: "Coder",
    tagline: "Writes, reviews, and refactors code using your learned patterns, preferences, and style.",
    img: "/memoji/coder.jpg",
    accentColor: "#3B82F6",
    accentGlow: "rgba(59,130,246,0.55)",
    lPct: 76.8, tPct: 25.5, size: 76,
    floatClass: "memoji-float-2",
  },
  {
    id: "zoe",
    name: "Zoe",
    role: "Researcher",
    tagline: "Performs deep web search, document retrieval, and fact-checking to keep your avatar current.",
    img: "/memoji/researcher.jpg",
    accentColor: "#06B6D4",
    accentGlow: "rgba(6,182,212,0.55)",
    lPct: 73.2, tPct: 74.5, size: 76,
    floatClass: "memoji-float-3",
  },
  {
    id: "leo",
    name: "Leo",
    role: "Planner",
    tagline: "Decomposes complex goals into clear task chains and tracks your progress to completion.",
    img: "/memoji/planner.jpg",
    accentColor: "#EC4899",
    accentGlow: "rgba(236,72,153,0.55)",
    lPct: 26.8, tPct: 74.5, size: 76,
    floatClass: "memoji-float-4",
  },
];

const CONNECTIONS: [string, string][] = [
  ["alex","maya"], ["alex","kai"], ["alex","zoe"], ["alex","leo"],
];

const W = 560, H = 560;
function pctToSvg(l: number, t: number) {
  return { x: (l / 100) * W, y: (t / 100) * H };
}

/* ── Training Modal — centered, curved edges ──────────────────────────── */
const TRAINING_ROLES = [
  "Personal Coach",
  "Code Partner",
  "Research Assistant",
  "Writing Partner",
  "Project Manager",
  "Knowledge Base",
];

function TrainingModal({ char, onClose }: { char: Character; onClose: () => void }) {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [pastedData, setPastedData]     = useState("");
  const [dragging, setDragging]         = useState(false);
  const [files, setFiles]               = useState<string[]>([]);
  const [trained, setTrained]           = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragging(false);
    const added = Array.from(e.dataTransfer.files)
      .filter(f => /\.(md|txt|json)$/i.test(f.name)).map(f => f.name);
    setFiles(p => [...p, ...added]);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setFiles(p => [...p, ...Array.from(e.target.files!).map(f => f.name)]);
  }, []);

  const canTrain = !!selectedRole || !!pastedData.trim() || files.length > 0;

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      {/* ── Dark blurred backdrop — clicks dismiss modal ───────────── */}
      <div
        className="absolute inset-0 cursor-pointer"
        style={{ background: "rgba(4,8,18,0.82)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}
        onClick={onClose}
      />

      {/* ── Modal card — fully opaque white, strongly shadowed ─────── */}
      <motion.div
        className="relative z-10 w-full max-w-[440px] rounded-3xl overflow-hidden"
        style={{
          background: "#ffffff",
          boxShadow: "0 32px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.20), 0 0 0 1px rgba(0,0,0,0.06)",
        }}
        initial={{ scale: 0.88, opacity: 0, y: 32 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 32 }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      >
        {/* Accent stripe */}
        <div style={{ height: 5, background: `linear-gradient(90deg, ${char.accentColor} 0%, ${char.accentColor}88 100%)` }} />

        {/* Scrollable body — compact so content fits without needing to scroll */}
        <div className="overflow-y-auto" style={{ maxHeight: "min(calc(100vh - 96px), 560px)" }}>
          <div className="p-5 flex flex-col gap-3.5">

            {trained ? (
              /* ── Success state ── */
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center gap-3 py-6"
              >
                <motion.div
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0"
                  style={{ border: `3px solid ${char.accentColor}`, boxShadow: `0 0 32px ${char.accentGlow}` }}
                >
                  <Image src={char.img} alt={char.name} fill className="object-cover object-top" />
                </motion.div>
                <div>
                  <p className="font-heading font-bold text-[#0f172a] text-xl mb-2">Training Started!</p>
                  <p className="text-[#475569] text-sm max-w-[260px] leading-relaxed mx-auto">
                    {char.name} is now learning from your data and will improve with every interaction.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-8 py-3 rounded-2xl text-sm font-bold text-white mt-1"
                  style={{
                    background: `linear-gradient(135deg, ${char.accentColor}, ${char.accentColor}cc)`,
                    boxShadow: `0 8px 24px ${char.accentGlow}`,
                  }}
                >
                  Got it!
                </button>
              </motion.div>

            ) : (
              <>
                {/* ── Header: avatar + name + close ─────────────────── */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0"
                      style={{ border: `2.5px solid ${char.accentColor}`, boxShadow: `0 0 16px ${char.accentGlow}` }}
                    >
                      <Image src={char.img} alt={char.name} fill className="object-cover object-top" />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-[#0f172a] text-lg leading-tight">{char.name}</p>
                      <p className="text-[11px] font-bold tracking-widest uppercase mt-0.5" style={{ color: char.accentColor }}>
                        {char.role} Agent
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-xl text-[#64748b] hover:text-[#0f172a] hover:bg-slate-100 transition-colors flex-shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* ── Tagline ────────────────────────────────────────── */}
                <p
                  className="text-sm text-[#334155] leading-relaxed px-4 py-3 rounded-2xl"
                  style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
                >
                  {char.tagline}
                </p>

                {/* ── Training role chips ────────────────────────────── */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] mb-2.5">
                    Training Role
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TRAINING_ROLES.map((label) => {
                      const active = selectedRole === label;
                      return (
                        <motion.button
                          key={label}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedRole(active ? null : label)}
                          className="px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-150"
                          style={active
                            ? { background: char.accentColor, borderColor: char.accentColor, color: "#fff", boxShadow: `0 4px 12px ${char.accentGlow}` }
                            : { background: "#f1f5f9", borderColor: "#e2e8f0", color: "#334155" }
                          }
                        >
                          {label}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* ── Upload drop zone ───────────────────────────────── */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#94a3b8] mb-2.5">
                    Upload or Paste Data
                  </p>
                  <motion.div
                    className="border-2 border-dashed rounded-2xl p-3.5 text-center cursor-pointer transition-colors"
                    style={{
                      borderColor: dragging ? char.accentColor : "#cbd5e1",
                      background: dragging ? `${char.accentColor}0d` : "#f8fafc",
                    }}
                    onDragOver={e => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}
                  >
                    <input ref={fileRef} type="file" accept=".md,.txt,.json" multiple className="hidden" onChange={handleFileInput} />
                    <Upload size={20} className="mx-auto mb-1.5" style={{ color: "#94a3b8" }} />
                    <p className="text-xs text-[#64748b]">
                      <span className="font-semibold text-[#334155]">.md / .txt / .json</span> — drag or click to browse
                    </p>
                  </motion.div>

                  <AnimatePresence>
                    {files.length > 0 && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                        className="mt-2 space-y-1 overflow-hidden"
                      >
                        {files.map((f, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-[#334155] bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl">
                            <FileText size={11} style={{ color: char.accentColor }} />{f}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>

                  <textarea
                    value={pastedData}
                    onChange={e => setPastedData(e.target.value)}
                    placeholder={`Or paste notes for ${char.name}…`}
                    rows={2}
                    className="w-full mt-2.5 rounded-xl px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] resize-none focus:outline-none transition-all"
                    style={{
                      background: "#f8fafc",
                      border: `1.5px solid ${pastedData ? char.accentColor : "#e2e8f0"}`,
                    }}
                  />
                </div>

                {/* ── Begin Training CTA ─────────────────────────────── */}
                <motion.button
                  onClick={() => canTrain && setTrained(true)}
                  disabled={!canTrain}
                  whileHover={canTrain ? { scale: 1.02, y: -1 } : {}}
                  whileTap={canTrain ? { scale: 0.98 } : {}}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-bold text-white transition-all"
                  style={{
                    background: canTrain
                      ? `linear-gradient(135deg, ${char.accentColor}, ${char.accentColor}cc)`
                      : "#e2e8f0",
                    color: canTrain ? "#fff" : "#94a3b8",
                    boxShadow: canTrain ? `0 8px 28px ${char.accentGlow}` : "none",
                    cursor: canTrain ? "pointer" : "not-allowed",
                  }}
                >
                  Begin Training
                  <ChevronRight size={15} />
                </motion.button>

                <p className="text-[10px] text-[#94a3b8] text-center -mt-1">Your data stays private and is never shared.</p>
              </>
            )}

          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Main component ───────────────────────────────────────────────────── */
export function MemojiGrid() {
  const [selected, setSelected] = useState<Character | null>(null);
  const [hovered,  setHovered]  = useState<string | null>(null);

  return (
    <>
      <div className="relative w-full max-w-[560px] mx-auto aspect-square select-none">

        {/* SVG orbital rings + connection lines */}
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          <defs>
            <radialGradient id="mgCenter" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="rgba(124,58,237,0.12)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          <circle cx={W/2} cy={H/2} r={210} fill="url(#mgCenter)" />

          {/* Inner ring */}
          <motion.circle cx={W/2} cy={H/2} r={138}
            fill="none" stroke="rgba(124,58,237,0.22)" strokeWidth={1.5} strokeDasharray="7 13"
            animate={{ strokeDashoffset: [0, -80] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          />
          {/* Outer ring */}
          <motion.circle cx={W/2} cy={H/2} r={222}
            fill="none" stroke="rgba(59,130,246,0.18)" strokeWidth={1.5} strokeDasharray="5 11"
            animate={{ strokeDashoffset: [0, 64] }}
            transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
          />

          {/* Connection lines */}
          {CONNECTIONS.map(([fromId, toId]) => {
            const from = CHARACTERS.find(c => c.id === fromId)!;
            const to   = CHARACTERS.find(c => c.id === toId)!;
            const fp = pctToSvg(from.lPct, from.tPct);
            const tp = pctToSvg(to.lPct, to.tPct);
            const isHot = hovered === toId || hovered === fromId;
            return (
              <motion.line key={`${fromId}-${toId}`}
                x1={fp.x} y1={fp.y} x2={tp.x} y2={tp.y}
                stroke={to.accentColor} strokeWidth={isHot ? 1.5 : 1}
                strokeDasharray="4 8" filter={isHot ? "url(#softGlow)" : undefined}
                animate={{ opacity: isHot ? 0.72 : 0.25 }}
                transition={{ duration: 0.3 }}
              />
            );
          })}

          {/* Pulse dots travelling along lines */}
          {CONNECTIONS.map(([fromId, toId], i) => {
            const from = CHARACTERS.find(c => c.id === fromId)!;
            const to   = CHARACTERS.find(c => c.id === toId)!;
            const fp = pctToSvg(from.lPct, from.tPct);
            const tp = pctToSvg(to.lPct, to.tPct);
            return (
              <motion.circle key={`dot-${toId}`} r={3} fill={to.accentColor}
                filter="url(#softGlow)"
                initial={{ cx: fp.x, cy: fp.y, opacity: 0 }}
                animate={{ cx: [fp.x, tp.x, fp.x], cy: [fp.y, tp.y, fp.y], opacity: [0, 1, 0] }}
                transition={{ duration: 2.6, delay: i * 0.7, repeat: Infinity, ease: "easeInOut" }}
              />
            );
          })}
        </svg>

        {/* Memoji character nodes — 3 layers to avoid CSS transform conflicts:
            Layer 1 (div)       : absolute positioning + events
            Layer 2 (div)       : CSS float animation only
            Layer 3 (motion.div): Framer Motion entry + hover scale        */}
        {CHARACTERS.map((char, idx) => {
          const sizePct = (char.size / W) * 100;
          const isHot   = hovered === char.id;

          return (
            /* ── Layer 1: positioning only ─────────────────────────────── */
            <div
              key={char.id}
              className="absolute cursor-pointer"
              style={{
                left: `${char.lPct}%`, top: `${char.tPct}%`,
                width: `${sizePct}%`, aspectRatio: "1/1",
                transform: "translate(-50%,-50%)",
                zIndex: isHot ? 20 : char.isCenter ? 10 : 5,
              }}
              onMouseEnter={() => setHovered(char.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => setSelected(char)}
            >
              {/* ── Layer 2: CSS float animation ────────────────────────── */}
              <div className={`relative w-full h-full ${char.floatClass}`}>

                {/* ── Layer 3: Framer Motion entry + hover scale ────────── */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: char.isCenter ? 0.1 : idx * 0.1 + 0.2, type: "spring", stiffness: 220 }}
                  whileHover={{ scale: char.isCenter ? 1.08 : 1.18 }}
                  whileTap={{ scale: 0.94 }}
                >
                  {/* Pulse ring on hover */}
                  {isHot && (
                    <div
                      className="absolute inset-0 rounded-full pulse-ring"
                      style={{ border: `2px solid ${char.accentColor}`, opacity: 0.5 }}
                    />
                  )}

                  {/* Outer glow */}
                  <div className="absolute inset-0 rounded-full transition-all duration-300"
                    style={{
                      boxShadow: `0 0 ${char.isCenter ? 44 : 28}px ${char.accentGlow}`,
                      opacity: isHot || char.isCenter ? 1 : 0.45,
                    }}
                  />

                  {/* Accent ring */}
                  <div className="absolute inset-0 rounded-full p-[3px]"
                    style={{ background: `linear-gradient(135deg,${char.accentColor},${char.accentColor}50)` }}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden bg-white shadow-inner">
                      <Image
                        src={char.img}
                        alt={char.name}
                        fill
                        className="object-cover object-top rounded-full"
                        sizes="(max-width: 768px) 20vw, 12vw"
                      />
                    </div>
                  </div>
                </motion.div>

                {/* Name + role — outside Layer 3 so they float but don't scale */}
                <div className="absolute top-[112%] left-1/2 -translate-x-1/2 text-center whitespace-nowrap pointer-events-none">
                  <p className="text-[clamp(7px,1.3vw,11px)] font-bold" style={{ color: char.accentColor }}>
                    {char.name}
                  </p>
                  <p className="text-[clamp(6px,1vw,9px)] text-text-muted">
                    {char.role}
                  </p>
                </div>

                {/* "Tap to train" tooltip */}
                <AnimatePresence>
                  {isHot && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.9 }}
                      className="absolute top-[136%] left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full text-[9px] font-semibold text-white whitespace-nowrap pointer-events-none"
                      style={{ background: char.accentColor, boxShadow: `0 4px 14px ${char.accentGlow}` }}
                    >
                      Train me
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>
          );
        })}
      </div>

      {/* Training modal */}
      <AnimatePresence>
        {selected && (
          <TrainingModal key={selected.id} char={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
