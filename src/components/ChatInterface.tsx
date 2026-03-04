"use client";

/**
 * ChatInterface — Avatar chat connected to live LLM streaming.
 *
 * Displays streaming responses token-by-token.
 * Passes message history to the API for context continuity.
 */

import { useState, useRef, useEffect } from "react";
import { useChat } from "@/hooks/useChat";

const AVATAR_SYSTEM_PROMPT = `You are EXOCORTEX, an embodied AI agent that learns from users and evolves through gamified progression.
You are helpful, curious, and personality-rich. You remember context and grow smarter over time.
Keep responses conversational and engaging.`;

export default function ChatInterface() {
  const { messages, isLoading, error, sendMessage, clearChat } = useChat(AVATAR_SYSTEM_PROMPT);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full glass-card rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200/60">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-slate-800 text-sm">EXOCORTEX Chat</span>
        </div>
        <button
          onClick={clearChat}
          className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
        >
          Clear
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-slate-400 text-sm mt-8">
            <p className="text-2xl mb-2">🧠</p>
            <p>Start a conversation with your EXOCORTEX agent.</p>
          </div>
        )}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-white/80 text-slate-800 border border-slate-200/60 shadow-sm"
              }`}
            >
              {msg.content}
              {msg.isStreaming && (
                <span className="inline-block w-1 h-4 ml-1 bg-current animate-pulse rounded" />
              )}
            </div>
          </div>
        ))}
        {error && (
          <div className="text-center text-red-400 text-xs py-2">{error}</div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-slate-200/60">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your agent anything…"
            rows={1}
            className="flex-1 resize-none rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
            style={{ minHeight: "42px", maxHeight: "120px" }}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="rounded-xl bg-blue-500 px-4 py-2.5 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? "…" : "Send"}
          </button>
        </div>
        <p className="text-xs text-slate-400 mt-1.5 pl-1">Enter to send · Shift+Enter for newline</p>
      </div>
    </div>
  );
}
