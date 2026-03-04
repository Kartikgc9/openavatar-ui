"use client";

/**
 * MemoryPanel — export and import agent memory as a ZIP file.
 *
 * Lets users backup memory to their device or transfer between environments.
 */

import { useState } from "react";
import { memory, APIError } from "@/lib/api";

export default function MemoryPanel() {
  const [agentId, setAgentId] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleExport = async () => {
    if (!agentId.trim()) return;
    setIsExporting(true);
    setMessage(null);
    try {
      const blob = await memory.exportZip(agentId);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `memory_export_${agentId}_${new Date().toISOString().slice(0, 10)}.zip`;
      a.click();
      URL.revokeObjectURL(url);
      setMessage({ type: "success", text: "Memory exported successfully. Check your downloads." });
    } catch (err) {
      setMessage({ type: "error", text: err instanceof APIError ? err.message : "Export failed" });
    } finally {
      setIsExporting(false);
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !agentId.trim()) return;
    setIsImporting(true);
    setMessage(null);
    try {
      const result = await memory.importZip(agentId, file) as Record<string, unknown>;
      const imported = result.imported as Record<string, number>;
      setMessage({
        type: "success",
        text: `Imported: ${imported.working ?? 0} working · ${imported.semantic ?? 0} semantic · ${imported.episodic ?? 0} episodic memories`,
      });
    } catch (err) {
      setMessage({ type: "error", text: err instanceof APIError ? err.message : "Import failed" });
    } finally {
      setIsImporting(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-800 text-sm mb-1">Memory Export / Import</h3>
        <p className="text-xs text-slate-500 mb-4">
          Back up your agent&apos;s memory to your device, or transfer it to another environment.
          The ZIP contains all 4 memory tiers: working, episodic, semantic, and procedural.
        </p>

        {/* Agent ID input */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-600 mb-1.5">Agent ID</label>
          <input
            type="text"
            value={agentId}
            onChange={(e) => setAgentId(e.target.value)}
            placeholder="e.g. 3fa85f64-5717-4562-b3fc-2c963f66afa6"
            className="w-full rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
          />
        </div>

        {/* Status message */}
        {message && (
          <div className={`rounded-xl px-4 py-3 text-sm mb-4 ${
            message.type === "success"
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-600 border border-red-200"
          }`}>
            {message.text}
          </div>
        )}

        {/* Export */}
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            disabled={isExporting || !agentId.trim()}
            className="flex-1 rounded-xl border border-blue-500 text-blue-600 px-4 py-2.5 text-sm font-medium hover:bg-blue-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isExporting ? "Exporting…" : "⬇ Export Memory"}
          </button>

          {/* Import */}
          <label className={`flex-1 rounded-xl border border-slate-300 text-slate-600 px-4 py-2.5 text-sm font-medium text-center cursor-pointer hover:bg-slate-50 transition-colors ${
            isImporting || !agentId.trim() ? "opacity-40 cursor-not-allowed" : ""
          }`}>
            {isImporting ? "Importing…" : "⬆ Import Memory"}
            <input
              type="file"
              accept=".zip"
              className="hidden"
              disabled={isImporting || !agentId.trim()}
              onChange={handleImport}
            />
          </label>
        </div>
      </div>

      {/* Tier info */}
      <div className="glass-card rounded-2xl p-5">
        <h4 className="text-xs font-semibold text-slate-600 mb-3">Memory Tier Contents</h4>
        <div className="space-y-2.5">
          {[
            { name: "Working Memory", icon: "⚡", desc: "Active context from Redis (24h TTL)", file: "working_memory.json" },
            { name: "Episodic Memory", icon: "📖", desc: "Timestamped interaction history from TimescaleDB", file: "episodic_memory.jsonl" },
            { name: "Semantic Memory", icon: "🔍", desc: "Vector embeddings from Qdrant (knowledge graph)", file: "semantic_memory.jsonl" },
            { name: "Procedural Memory", icon: "🔧", desc: "Learned skill patterns from PostgreSQL", file: "procedural_memory.json" },
          ].map((tier) => (
            <div key={tier.name} className="flex items-start gap-3">
              <span className="text-lg">{tier.icon}</span>
              <div>
                <p className="text-sm font-medium text-slate-700">{tier.name}</p>
                <p className="text-xs text-slate-400">{tier.desc}</p>
                <code className="text-xs text-slate-400 font-mono">{tier.file}</code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
