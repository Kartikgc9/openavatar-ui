"use client";

/**
 * Dashboard — main user control panel
 *
 * Tabs:
 *   Chat     — streaming agent chat
 *   Agent    — XP, level, skills, leaderboard
 *   API Keys — developer API key management
 *   Memory   — export / import agent memory
 */

import { useState } from "react";
import Link from "next/link";
import ChatInterface from "@/components/ChatInterface";
import GamificationPanel from "@/components/GamificationPanel";
import ApiKeyDashboard from "@/components/ApiKeyDashboard";
import MemoryPanel from "@/components/MemoryPanel";

type Tab = "chat" | "agent" | "keys" | "memory";

const TABS: { id: Tab; label: string }[] = [
  { id: "chat",   label: "Chat"     },
  { id: "agent",  label: "Agent"    },
  { id: "keys",   label: "API Keys" },
  { id: "memory", label: "Memory"   },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("chat");

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>

      {/* Header */}
      <header
        className="sticky top-0 z-40"
        style={{
          background:   "rgba(248,246,243,0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border-divider)",
        }}
      >
        <div className="container-main">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: "var(--orange)" }} />
              <span className="font-bold text-sm" style={{ color: "var(--charcoal)" }}>
                OpenAvatar
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{
                  background: "var(--cream-dark)",
                  color:      "var(--muted)",
                }}
              >
                Dashboard
              </span>
            </Link>

            {/* Tab nav */}
            <nav className="flex gap-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                  style={{
                    background: activeTab === tab.id ? "var(--orange)"        : "transparent",
                    color:      activeTab === tab.id ? "#fff"                 : "var(--muted)",
                    boxShadow:  activeTab === tab.id ? "0 2px 10px rgba(255,89,0,0.25)" : "none",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container-main py-6">
        {activeTab === "chat" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-120px)]">
            <div className="lg:col-span-2 h-full">
              <ChatInterface />
            </div>
            <div className="overflow-y-auto">
              <GamificationPanel />
            </div>
          </div>
        )}

        {activeTab === "agent" && (
          <div className="max-w-2xl mx-auto">
            <GamificationPanel />
          </div>
        )}

        {activeTab === "keys" && (
          <div className="max-w-2xl mx-auto">
            <ApiKeyDashboard />
          </div>
        )}

        {activeTab === "memory" && (
          <div className="max-w-2xl mx-auto">
            <MemoryPanel />
          </div>
        )}
      </main>
    </div>
  );
}
