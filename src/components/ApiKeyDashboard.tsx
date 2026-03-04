"use client";

/**
 * ApiKeyDashboard — manage API keys for agent-as-a-service access.
 *
 * Developers use these keys to call agents from their own projects via:
 *   X-API-Key: exo_live_sk_<key>
 */

import { useState, useEffect } from "react";
import { subscriptions, ApiKey } from "@/lib/api";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy} className="text-xs text-blue-500 hover:text-blue-700 transition-colors">
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export default function ApiKeyDashboard() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [newLabel, setNewLabel] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [justCreated, setJustCreated] = useState<ApiKey | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    subscriptions.listApiKeys().then(setKeys).catch(console.error);
  }, []);

  const createKey = async () => {
    if (!newLabel.trim()) return;
    setIsCreating(true);
    setError(null);
    try {
      const key = await subscriptions.createApiKey(newLabel.trim());
      setJustCreated(key);
      setKeys((prev) => [key, ...prev]);
      setNewLabel("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to create key");
    } finally {
      setIsCreating(false);
    }
  };

  const revokeKey = async (keyId: string) => {
    if (!confirm("Revoke this API key? Apps using it will stop working immediately.")) return;
    try {
      await subscriptions.revokeApiKey(keyId);
      setKeys((prev) =>
        prev.map((k) => (k.id === keyId ? { ...k, is_active: false } : k))
      );
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to revoke key");
    }
  };

  return (
    <div className="space-y-4">
      {/* New key created — show full key ONCE */}
      {justCreated?.full_key && (
        <div className="glass-card rounded-2xl p-5 border border-emerald-200 bg-emerald-50/50">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-emerald-800 text-sm">New API Key Created</h3>
            <button onClick={() => setJustCreated(null)} className="text-emerald-500 text-xs">Dismiss</button>
          </div>
          <p className="text-xs text-emerald-700 mb-2">
            Copy this key now — it will not be shown again.
          </p>
          <div className="flex items-center gap-2 bg-white/70 rounded-lg px-3 py-2 border border-emerald-200">
            <code className="flex-1 text-xs font-mono text-slate-700 break-all">{justCreated.full_key}</code>
            <CopyButton text={justCreated.full_key} />
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Use as: <code className="font-mono">X-API-Key: {justCreated.full_key}</code>
          </p>
        </div>
      )}

      {/* Create new key */}
      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-800 text-sm mb-3">Create API Key</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && createKey()}
            placeholder="e.g. My Production App"
            className="flex-1 rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20"
          />
          <button
            onClick={createKey}
            disabled={isCreating || !newLabel.trim()}
            className="rounded-xl bg-blue-500 px-4 py-2.5 text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            {isCreating ? "Creating…" : "Generate Key"}
          </button>
        </div>
        {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
      </div>

      {/* Key list */}
      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-slate-800 text-sm mb-3">Your API Keys</h3>
        {keys.length === 0 ? (
          <p className="text-sm text-slate-400 text-center py-4">
            No API keys yet. Generate one above to start building.
          </p>
        ) : (
          <div className="space-y-3">
            {keys.map((key) => (
              <div
                key={key.id}
                className={`flex items-center gap-3 p-3 rounded-xl border ${
                  key.is_active
                    ? "border-slate-200 bg-white/50"
                    : "border-slate-100 bg-slate-50/50 opacity-50"
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${key.is_active ? "bg-emerald-400" : "bg-slate-300"}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-slate-700">{key.label}</p>
                    {!key.is_active && (
                      <span className="text-xs text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">Revoked</span>
                    )}
                  </div>
                  <code className="text-xs text-slate-400 font-mono">{key.key_prefix}</code>
                  <span className="text-xs text-slate-400 ml-2">
                    {key.request_count.toLocaleString()} requests
                  </span>
                </div>
                {key.is_active && (
                  <button
                    onClick={() => revokeKey(key.id)}
                    className="text-xs text-red-400 hover:text-red-600 transition-colors"
                  >
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Usage info */}
      <div className="glass-card rounded-2xl p-4 bg-slate-50/50">
        <h4 className="text-xs font-semibold text-slate-600 mb-2">How to use</h4>
        <code className="block text-xs text-slate-700 bg-white/70 rounded-lg p-3 border border-slate-200 font-mono whitespace-pre">
{`curl -X POST https://api.exocortex.ai/api/v1/llm/complete \\
  -H "X-API-Key: exo_live_sk_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{"messages":[{"role":"user","content":"Hello"}]}'`}
        </code>
      </div>
    </div>
  );
}
