"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function LoginPage() {
  const router = useRouter();
  const { login, register, isLoading, error } = useAuth();
  const [mode, setMode]         = useState<"login" | "register">("login");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok =
      mode === "login"
        ? await login(email, password)
        : await register(email, password, username);
    if (ok) router.push("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: "var(--cream)" }}
    >
      {/* Back to home */}
      <Link
        href="/"
        className="absolute top-6 left-6 text-sm font-medium transition-opacity hover:opacity-70"
        style={{ color: "var(--muted)" }}
      >
        ← Back to home
      </Link>

      {/* Card */}
      <div
        className="w-full max-w-md rounded-3xl p-8"
        style={{
          background:   "#fff",
          border:       "1px solid var(--border-divider)",
          boxShadow:    "0 4px 40px rgba(42,49,50,0.08)",
        }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: "var(--orange)" }}
            />
            <span
              className="font-bold text-lg tracking-tight"
              style={{ color: "var(--charcoal)" }}
            >
              OpenAvatar
            </span>
          </div>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            {mode === "login" ? "Sign in to your agent" : "Create your account"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <div>
              <label
                htmlFor="username"
                className="block text-xs font-semibold mb-1.5"
                style={{ color: "var(--charcoal-light)" }}
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="your_username"
                className="input-field"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: "var(--charcoal-light)" }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="input-field"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: "var(--charcoal-light)" }}
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="input-field"
            />
          </div>

          {error && (
            <div
              className="text-sm text-center rounded-xl px-4 py-2.5"
              style={{
                color:      "var(--orange-dark)",
                background: "var(--orange-pale)",
                border:     "1px solid rgba(255,89,0,0.20)",
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary w-full justify-center"
            style={{ opacity: isLoading ? 0.6 : 1, cursor: isLoading ? "not-allowed" : "pointer" }}
          >
            {isLoading
              ? "…"
              : mode === "login"
              ? "Sign In →"
              : "Create Account →"}
          </button>
        </form>

        <p
          className="text-center text-sm mt-6"
          style={{ color: "var(--muted)" }}
        >
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="font-semibold transition-opacity hover:opacity-70"
            style={{ color: "var(--orange)" }}
          >
            {mode === "login" ? "Sign up" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
